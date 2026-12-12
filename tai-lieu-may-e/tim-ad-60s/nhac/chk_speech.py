import sys,os,glob,site
for sp in site.getsitepackages():
    for d in glob.glob(os.path.join(sp,"nvidia","*","bin")):
        os.add_dll_directory(d); os.environ["PATH"]=d+os.pathsep+os.environ["PATH"]
from faster_whisper import WhisperModel
m=WhisperModel("large-v3",device="cuda",compute_type="int8_float16")
for f in sys.argv[1:]:
    import subprocess,numpy as np; a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout,np.float32)
    segs,_=m.transcribe(a,vad_filter=True,language="vi")
    t=" ".join(s.text for s in segs if s.no_speech_prob<0.5)
    print(os.path.basename(f),"->",repr(t[:200]))
