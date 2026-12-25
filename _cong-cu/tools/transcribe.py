
import sys, json, subprocess, mlx_whisper
src, out = sys.argv[1], sys.argv[2]
wav = out + '.wav'
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ac','1','-ar','16000',wav],check=True)
r = mlx_whisper.transcribe(wav, path_or_hf_repo='mlx-community/whisper-large-v3-turbo', language='vi',
    initial_prompt='Bài giảng cờ tướng của Triệu Hâm Hâm: khai cuộc, trung pháo, bình phong mã, phản cung mã, thuận pháo, tiên nhân chỉ lộ, phi tượng, khởi mã, quá cung pháo, sĩ giác pháo, xuất xe, trực xe, hoành xe, tốt đầu, trung binh, binh lực.',
    condition_on_previous_text=False)
with open(out,'w') as f:
    for s in r['segments']:
        f.write('[%d:%02d] %s\n' % (s['start']//60, s['start']%60, s['text'].strip()))
print('segments', len(r['segments']))
