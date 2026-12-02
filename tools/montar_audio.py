"""Gera uma faixa MP3 alinhada a um vídeo a partir de gravações e tempos em JSON."""
import argparse, json, subprocess, tempfile
from pathlib import Path

def run(*args):
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*map(str,args)],check=True)

def duration(path):
    return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(path)]))

def build(video, manifest, output):
    total=duration(video); manifest=Path(manifest); cues=json.loads(manifest.read_text(encoding='utf-8')); last=0
    with tempfile.TemporaryDirectory() as tmp:
        files=[]
        def segment(length, source=None):
            if length<=0.001:return
            path=Path(tmp)/f'{len(files):04}.wav'
            args=['-f','lavfi','-i','anullsrc=r=48000:cl=mono'] if source is None else ['-i',source]
            run(*args,'-t',f'{length:.6f}','-ar','48000','-ac','1','-c:a','pcm_s16le',path);files.append(path)
        for cue in sorted(cues,key=lambda x:float(x['inicio'])):
            start=float(cue['inicio']); source=manifest.parent/cue['arquivo']; length=duration(source)
            if not last<=start or start+length>total:raise ValueError(f'Trecho sobreposto ou fora do vídeo: {source}')
            segment(start-last);segment(length,source);last=start+length
        segment(total-last)
        listing=Path(tmp)/'lista.txt';listing.write_text('\n'.join(f"file '{p.as_posix()}'" for p in files))
        run('-f','concat','-safe','0','-i',listing,'-af',f'apad,atrim=duration={total}','-c:a','libmp3lame','-b:a','96k',output)
    print(f'Faixa gerada: {output} ({total:.2f}s)')
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('video');p.add_argument('manifesto');p.add_argument('saida');a=p.parse_args();build(a.video,a.manifesto,a.saida)
