"""Original VELORA lounge instrumental; synthesized entirely from oscillators and noise."""
import numpy as np, scipy.signal as sig, scipy.io.wavfile as wav
from pathlib import Path
sr=44100
tempo=82
beat=60/tempo
bars=24
T=bars*4*beat
N=round(T*sr)
rng=np.random.default_rng(2567)
mix=np.zeros((N,2), np.float64)
def midi(n):return 440*2**((n-69)/12)
def add(y,start,amp=1,pan=0):
    pos=round(start*beat*sr)%N
    y=np.asarray(y)*amp
    a=(np.arange(len(y))+pos)%N
    th=(pan+1)*np.pi/4
    mix[a,0]+=y*np.cos(th)
    mix[a,1]+=y*np.sin(th)
def env(t,d,k=.015,rel=.19):
    return (1-np.exp(-t/k))*np.clip((d+rel-t)/rel,0,1)
def rhodes(n,dur,vel):
    d=dur*beat; t=np.arange(round((d+.32)*sr))/sr; f=midi(n)
    # Gentle struck-tine harmonics and slightly different partial decays; vibrato grows slowly.
    p=2*np.pi*f*t+.012*np.sin(2*np.pi*5.1*t)*(1-np.exp(-t*3))
    a=env(t,d,.007,.32)
    return a*(.71*np.sin(p+0.12*np.sin(p*2)*np.exp(-t*4))*np.exp(-t*.85)
     +.18*np.sin(2.001*p)*np.exp(-t*2.4)+.085*np.sin(3.004*p)*np.exp(-t*4)+.025*np.sin(7.07*p)*np.exp(-t*20))*vel
def piano(n,dur,vel):
    d=dur*beat; t=np.arange(round((d+.30)*sr))/sr; f=midi(n); a=env(t,d,.003,.30)
    y=np.zeros_like(t)
    for i,weight in enumerate([1,.52,.22,.12,.073,.045,.023],1):
        # independent inharmonic string pairs
        phase=2*np.pi*f*i*(1+.00012*i*i)*t
        y+=weight*(np.sin(phase)+.38*np.sin(phase*(1+.00048))+.23*np.sin(phase*(1-.00066)))*np.exp(-t*(.75+i*.42))/2
    return a*y*.58*vel
def bass(n,dur):
    d=dur*beat; t=np.arange(round((d+.17)*sr))/sr; f=midi(n)
    ph=2*np.pi*f*t+.05*np.exp(-t*8)*np.sin(2*np.pi*f*t)
    return env(t,d,.009,.17)*(.75*np.sin(ph)*np.exp(-t*.48)+.21*np.sin(2*ph)*np.exp(-t*1.9)+.09*np.sin(3*ph)*np.exp(-t*4))
def pluck(n,dur):
    d=dur*beat;t=np.arange(round((d+.3)*sr))/sr; f=midi(n)
    p=2*np.pi*f*t
    return env(t,d,.004,.30)*(.66*np.sin(p)*np.exp(-t*2.8)+.21*np.sin(p*2+.12)*np.exp(-t*5.7)+.08*np.sin(p*3)*np.exp(-t*9)+.05*np.sin(p*4)*np.exp(-t*13))
def pad(n,dur):
    d=dur*beat;t=np.arange(round((d+.7)*sr))/sr; f=midi(n)
    a=(1-np.exp(-t/.45))*np.clip((d+.7-t)/.7,0,1)
    return .48*a*(np.sin(2*np.pi*f*t)+.28*np.sin(2*np.pi*(f*1.0022)*t)+.18*np.sin(2*np.pi*f*2*t))
def shaker(long=False):
    t=np.arange(round((.24 if long else .11)*sr))/sr
    n=rng.normal(0,1,len(t))
    f=sig.sosfilt(sig.butter(2,[3600,9500],btype='bandpass',fs=sr,output='sos'),n)
    return f*(1-np.exp(-t/.007))*np.exp(-t/(.065 if long else .033))
def kick():
    t=np.arange(round(.22*sr))/sr
    return np.sin(2*np.pi*(51*t+1.25*(1-np.exp(-t*30))))*np.exp(-t*21)*(1-np.exp(-t/.002))
def brush():
    t=np.arange(round(.19*sr))/sr;n=rng.normal(0,1,len(t))
    n=sig.sosfilt(sig.butter(2,[900,5600],btype='bandpass',fs=sr,output='sos'),n)
    return n*(1-np.exp(-t/.024))*np.exp(-t*12)
# 24 original bars, harmonies deliberately voiced for a fashion-editorial feel.
chords=[
(41,[53,57,60,64,67]),(43,[53,58,62,65,69]),(45,[55,60,64,67,71]),(38,[53,57,60,64,69]),
(46,[53,57,60,62,65]),(43,[53,58,62,65,69]),(48,[52,58,62,65,69]),(48,[52,55,58,62,69]),
(41,[53,57,60,64,67]),(45,[55,60,64,67,71]),(46,[53,57,60,62,65]),(38,[53,57,60,64,69]),
(43,[53,58,62,65,69]),(48,[52,58,62,65,69]),(45,[55,60,64,67,71]),(38,[54,57,60,64,69]),
(46,[53,55,57,60,65]),(45,[55,60,64,67,71]),(43,[53,58,62,65,69]),(48,[52,58,62,65,69]),
(41,[53,57,60,64,67]),(38,[53,57,60,64,69]),(43,[53,58,62,65,69]),(48,[52,58,62,65,69])]
# Sparse original melodic phrases, not derived from any existing work.
mel={
0:[(.7,69,.66),(1.62,72,1.1),(3.14,67,.62)],
1:[(.25,65,.8),(1.65,69,.55),(2.38,70,1.2)],
2:[(.2,67,1.4),(2.12,71,.6),(3.07,72,.62)],
3:[(.5,69,1.42),(2.3,64,.55),(3.18,65,.55)],
4:[(0,65,1.1),(1.7,69,.8),(3.1,72,.5)],
5:[(.5,74,.67),(1.4,72,.65),(2.4,70,1.2)],
6:[(.2,69,1.15),(1.85,65,.7),(3.1,64,.58)],
7:[(.3,62,1.3),(2.25,67,1.25)],
8:[(.4,72,.9),(1.8,76,.7),(3.12,74,.58)],
9:[(.3,71,1.65),(2.25,72,.55),(3.1,67,.7)],
10:[(.5,69,.7),(1.5,65,1.2),(3.15,62,.58)],
11:[(.2,64,1.35),(2.1,65,.7),(3,69,.67)],
12:[(.3,70,1.1),(1.9,74,1.1)],
13:[(.45,72,.65),(1.3,69,.6),(2.2,65,1.15)],
14:[(.3,67,.58),(1.18,71,.83),(2.65,72,.75)],
15:[(.5,66,1.3),(2.3,69,1.15)],
16:[(.15,65,.7),(1.25,69,.55),(2,72,1.6)],
17:[(.5,71,.7),(1.45,67,1),(3.05,64,.63)],
18:[(.4,65,.7),(1.3,69,.7),(2.1,70,1.3)],
19:[(.25,69,.8),(1.6,65,.65),(2.55,64,.85)],
20:[(.25,67,1.2),(2.05,69,.6),(3.13,72,.58)],
21:[(.2,69,1.0),(1.5,65,.72),(2.65,64,.8)],
22:[(.45,62,.72),(1.55,65,.8),(2.7,69,.74)],
23:[(.3,67,1.25),(2.32,64,.9)]
}
for b,(root,notes) in enumerate(chords):
    st=b*4
    for i,n in enumerate(notes):
        add(rhodes(n,2.6-i*.065,.95),st+0.02+i*.035,.074,-.18+(i-2)*.11)
    for i,n in enumerate(notes[1:]):
        add(rhodes(n,1.12,.8),st+2.43+i*.048,.032,.2-(i-1)*.09)
    # velvety chord bed, low enough not to dominate the interface.
    for i,n in enumerate(notes[1:4]):
        add(pad(n,3.8),st,.013,(-.5,0,.5)[i])
    add(bass(root,1.8),st+.006,.104,-.05)
    fifth=root+7 if root<=43 else root-5
    add(bass(fifth,1.5),st+2.00,.064,.04)
    # B-side motif alternates the textures and leaves silence between notes.
    for j,(on,n,d) in enumerate(mel[b]):
        v=.82+.20*rng.random(); h=.018*rng.normal()
        add(piano(n,d,v),st+on+h,.086,.12)
        if b in [8,9,12,13,16,17,18,20,22] and j==0:
            add(pluck(n+12,.8),st+on+.15,.018,.6)
    for j in range(8):
        shift=.075 if j%2 else .008;
        add(shaker(j%4==2),st+j*.5+shift,.022*(.72 if j%2 else 1)*(.85+.3*rng.random()),-.42 if j%2 else .34)
    if b>1:
        add(kick(),st,.056,0)
        if b%2==0:add(kick(),st+2.52,.035,0)
        add(brush(),st+1.07,.034,-.12);add(brush(),st+3.05,.032,.12)
# Diffuse spatial ambience, no sampled room or music.
for channel in (0,1):
    x=mix[:,channel].copy()
    for delay,g in zip([.031,.053,.079,.113,.173,.227,.331,.46,.64,.86],[.105,.075,.06,.053,.043,.034,.025,.018,.012,.008]):
        dd=round((delay+(0.011 if channel else 0))*sr)
        damp=sig.sosfilt(sig.butter(1,4800/(1+delay*1.1),fs=sr,output='sos'),x)
        mix[:,channel]+=g*np.roll(damp,dd)
# Mild dynamics, low-mid warmth, bounded output.
mix=sig.sosfilt(sig.butter(2,32,btype='highpass',fs=sr,output='sos'),mix,axis=0)
mix=np.tanh(mix*1.18)/1.18
mix*=.83/np.max(np.abs(mix))
# Very short equal-power boundary settling: avoids click on browser loop.
fade=round(.014*sr);mix[:fade]*=np.linspace(0,1,fade)[:,None];mix[-fade:]*=np.linspace(1,0,fade)[:,None]
wav.write('VELORA_MIDNIGHT_SILK.wav',sr,np.int16(mix*32767))
print('Original procedural composition',T,'seconds, peak',np.max(np.abs(mix)), 'RMS dBFS',20*np.log10(np.sqrt(np.mean(mix**2))))
