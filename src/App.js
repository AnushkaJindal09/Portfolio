import React from 'react';
import { useState, useEffect, useRef } from 'react';

const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800;900&family=Inter:wght@300;400;500&family=IBM+Plex+Mono:wght@400;500&display=swap');

*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
html{scroll-behavior:smooth;}
body{background:#2e2e2e;color:#F0F0F0;font-family:'Inter',sans-serif;overflow-x:hidden;cursor:none;}
::-webkit-scrollbar{width:2px;}
::-webkit-scrollbar-thumb{background:#4F8EF7;}
::-webkit-scrollbar-track{background:#2e2e2e;}

.cd{position:fixed;width:6px;height:6px;background:#4F8EF7;border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:transform .1s;}
.cr{position:fixed;width:30px;height:30px;border:1px solid rgba(79,142,247,0.4);border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);}
.cd.h{transform:translate(-50%,-50%) scale(3);background:#4F8EF7;opacity:0.6;}
.cr.h{transform:translate(-50%,-50%) scale(1.5);border-color:rgba(79,142,247,0.6);}

nav{position:fixed;top:0;left:0;right:0;z-index:200;display:flex;align-items:center;justify-content:space-between;padding:20px 60px;background:rgba(46,46,46,0.97);backdrop-filter:blur(20px);border-bottom:1px solid rgba(79,142,247,0.15);}
.logo{font-family:'Syne',sans-serif;font-size:20px;font-weight:700;color:#F0F0F0;letter-spacing:-0.02em;}
.logo span{color:#4F8EF7;}
.navlinks{display:flex;gap:40px;list-style:none;}
.navlinks a{font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.1em;color:rgba(240,240,240,0.5);text-decoration:none;transition:color .2s;}
.navlinks a:hover{color:#4F8EF7;}
.navcta{font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.1em;padding:9px 22px;border:1px solid rgba(79,142,247,0.5);color:#4F8EF7;text-decoration:none;border-radius:3px;transition:all .25s;}
.navcta:hover{background:#4F8EF7;color:#fff;}

#hero{min-height:100vh;display:grid;grid-template-columns:1fr;overflow:hidden;position:relative;}
.hero-l{display:flex;flex-direction:column;justify-content:center;padding:120px 60px 100px;position:relative;z-index:2;}
.hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(79,142,247,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(79,142,247,0.04) 1px,transparent 1px);background-size:60px 60px;pointer-events:none;z-index:0;}
.hero-glow{position:absolute;width:600px;height:600px;top:-200px;right:-100px;background:radial-gradient(circle,rgba(79,142,247,0.08) 0%,transparent 65%);pointer-events:none;z-index:0;}

.hero-eyebrow{font-family:'IBM Plex Mono',monospace;font-size:12px;letter-spacing:0.2em;color:#4F8EF7;text-transform:lowercase;margin-bottom:28px;display:flex;align-items:center;gap:14px;position:relative;z-index:1;opacity:0;animation:up .7s ease forwards;}
.hero-eyebrow::before{content:'';width:32px;height:1px;background:#4F8EF7;}
.hero-name{font-family:'Syne',sans-serif;font-weight:700;font-size:clamp(50px,6vw,108px);line-height:0.9;letter-spacing:-0.03em;margin-bottom:24px;position:relative;z-index:1;opacity:0;animation:up .7s .1s ease forwards;}
.hero-name .n1{display:inline;color:#F0F0F0;}
.hero-name .n2{display:inline;color:#4F8EF7;}
.hero-desc{font-size:17px;font-weight:300;color:rgba(240,240,240,0.7);line-height:1.85;max-width:460px;margin-bottom:44px;position:relative;z-index:1;opacity:0;animation:up .7s .2s ease forwards;}
.hero-desc strong{color:#F0F0F0;font-weight:500;}
.hero-desc em{color:#4F8EF7;font-style:normal;}
.hero-btns{display:flex;gap:14px;position:relative;z-index:1;opacity:0;animation:up .7s .3s ease forwards;}
.btn-main{display:inline-flex;align-items:center;gap:10px;padding:14px 32px;background:#4F8EF7;color:#fff;font-family:'Syne',sans-serif;font-size:14px;font-weight:700;border-radius:3px;text-decoration:none;transition:all .25s;}
.btn-main:hover{background:#3a7bd5;transform:translateY(-2px);box-shadow:0 12px 32px rgba(79,142,247,0.3);}
.btn-ghost{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border:1px solid rgba(240,240,240,0.25);color:rgba(240,240,240,0.7);font-family:'Syne',sans-serif;font-size:14px;font-weight:500;border-radius:3px;text-decoration:none;transition:all .25s;}
.btn-ghost:hover{border-color:rgba(79,142,247,0.6);color:#4F8EF7;}

.hero-stats{display:grid;grid-template-columns:repeat(3,180px);border-top:1px solid rgba(79,142,247,0.15);margin-top:48px;position:relative;z-index:1;}
.hstat{padding:20px 16px;text-align:center;border-right:1px solid rgba(79,142,247,0.1);}
.hstat:last-child{border-right:none;}
.hstat-n{font-family:'Syne',sans-serif;font-size:46px;font-weight:700;color:#4F8EF7;line-height:1;}
.hstat-l{font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.15em;color:rgba(240,240,240,0.4);margin-top:4px;text-transform:uppercase;}

.mq{overflow:hidden;border-top:1px solid rgba(79,142,247,0.1);border-bottom:1px solid rgba(79,142,247,0.1);background:#383838;padding:13px 0;}
.mq-t{display:flex;width:max-content;animation:mq 22s linear infinite;}
.mq-t s{font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.16em;color:rgba(240,240,240,0.4);text-transform:uppercase;padding:0 30px;white-space:nowrap;text-decoration:none;}
.mq-t .dot{color:#4F8EF7;}
@keyframes mq{from{transform:translateX(0)}to{transform:translateX(-50%)}}

.sec{padding:100px 60px;}
.label{font-family:'IBM Plex Mono',monospace;font-size:13px;letter-spacing:0.2em;color:#4F8EF7;text-transform:lowercase;margin-bottom:14px;display:flex;align-items:center;gap:10px;}
.label::before{content:attr(data-n);opacity:0.4;}
.title{font-family:'Syne',sans-serif;font-size:clamp(36px,5vw,58px);font-weight:700;letter-spacing:-0.025em;line-height:0.95;color:#F0F0F0;margin-bottom:56px;}
.title em{font-style:italic;color:rgba(240,240,240,0.25);font-weight:700;}
hr.sep{border:none;border-top:1px solid rgba(79,142,247,0.1);margin:0 60px;}

#about{background:#2e2e2e;display:grid;grid-template-columns:1.1fr 0.9fr;gap:80px;align-items:start;}
.about-l .title{margin-bottom:32px;}
.ap{font-size:16px;font-weight:300;color:rgba(240,240,240,0.7);line-height:1.9;margin-bottom:18px;}
.ap strong{color:#F0F0F0;font-weight:500;}
.ap .hl{color:#4F8EF7;font-weight:500;}
.pullq{font-family:'Syne',sans-serif;font-size:20px;font-style:italic;font-weight:500;color:rgba(240,240,240,0.35);line-height:1.55;border-left:2px solid #4F8EF7;padding-left:22px;margin:28px 0;}
.tagrow{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px;}
.tg{padding:6px 14px;border:1px solid rgba(79,142,247,0.25);border-radius:2px;font-family:'IBM Plex Mono',monospace;font-size:11px;color:rgba(240,240,240,0.55);transition:all .2s;cursor:default;}
.tg:hover{border-color:#4F8EF7;color:#4F8EF7;}
.about-cards{display:flex;flex-direction:column;gap:2px;}
.acard{padding:24px 28px;background:#383838;border-left:2px solid transparent;transition:all .25s;cursor:default;}
.acard:hover{border-left-color:#4F8EF7;background:#424242;}
.ac-label{font-family:'IBM Plex Mono',monospace;font-size:10px;letter-spacing:0.16em;color:#4F8EF7;text-transform:uppercase;margin-bottom:10px;}
.ac-title{font-size:16px;font-weight:500;color:#F0F0F0;margin-bottom:5px;font-family:'Syne',sans-serif;}
.ac-sub{font-size:13px;color:rgba(240,240,240,0.55);line-height:1.65;}
.ac-meta{font-family:'IBM Plex Mono',monospace;font-size:11px;color:rgba(79,142,247,0.7);margin-top:7px;}

#skills{background:#383838;}
.skill-tabs{display:flex;border-bottom:1px solid rgba(79,142,247,0.15);margin-bottom:0;gap:0;}
.stab{padding:14px 24px;background:transparent;font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.1em;color:rgba(240,240,240,0.4);cursor:pointer;border:none;border-bottom:2px solid transparent;outline:none;transition:all .2s;margin-bottom:-1px;}
.stab.on{color:#4F8EF7;border-bottom-color:#4F8EF7;}
.stab:hover:not(.on){color:rgba(240,240,240,0.7);}
.spanel{background:#2e2e2e;padding:44px;}
.sp-title{font-family:'Syne',sans-serif;font-size:28px;font-weight:700;color:#F0F0F0;margin-bottom:8px;letter-spacing:-0.02em;}
.sp-desc{font-size:14px;color:rgba(240,240,240,0.5);margin-bottom:36px;font-weight:300;line-height:1.7;max-width:520px;}
.bars{display:flex;flex-direction:column;gap:20px;}
.bar{display:flex;flex-direction:column;gap:7px;}
.bar-top{display:flex;justify-content:space-between;align-items:baseline;}
.bar-name{font-size:15px;font-weight:400;color:#F0F0F0;}
.bar-pct{font-family:'IBM Plex Mono',monospace;font-size:12px;color:#4F8EF7;}
.bar-track{height:2px;background:rgba(240,240,240,0.1);border-radius:1px;overflow:hidden;}
.bar-fill{height:100%;background:linear-gradient(90deg,#3a7bd5,#4F8EF7);transform:scaleX(0);transform-origin:left;transition:transform 1.2s cubic-bezier(.16,1,.3,1);border-radius:1px;}
.bar-fill.on{transform:scaleX(1);}
.skill-tags{display:flex;flex-wrap:wrap;gap:9px;}
.sk-tag{padding:8px 16px;border:1px solid rgba(79,142,247,0.2);border-radius:2px;font-family:'IBM Plex Mono',monospace;font-size:12px;color:rgba(240,240,240,0.55);transition:all .2s;cursor:default;}
.sk-tag:hover{border-color:#4F8EF7;color:#4F8EF7;}

#projects{background:#2e2e2e;}
.proj-list{display:grid;gap:2px;margin-top:0;}
.proj{display:grid;grid-template-columns:320px 1fr;background:#383838;overflow:hidden;transition:background .3s;min-height:270px;}
.proj:hover{background:#424242;}
.proj.rev{direction:rtl;}
.proj.rev>*{direction:ltr;}
.proj-vis{background:#2e2e2e;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;padding:40px;}
.proj-vis-n{position:absolute;font-family:'Syne',sans-serif;font-size:130px;font-weight:700;color:rgba(240,240,240,0.04);top:50%;left:50%;transform:translate(-50%,-50%);user-select:none;line-height:1;}
.proj-vis-icon{font-size:52px;position:relative;z-index:1;}
.proj-vis-tag{position:absolute;bottom:14px;left:0;right:0;text-align:center;font-family:'IBM Plex Mono',monospace;font-size:10px;letter-spacing:0.15em;color:rgba(240,240,240,0.2);text-transform:uppercase;}
.proj-sep{position:absolute;top:0;bottom:0;right:0;width:1px;background:linear-gradient(180deg,transparent,rgba(79,142,247,0.25),transparent);}
.proj-body{padding:44px 48px;display:flex;flex-direction:column;justify-content:center;}
.proj-meta{display:flex;align-items:center;gap:10px;margin-bottom:14px;}
.proj-idx{font-family:'IBM Plex Mono',monospace;font-size:10px;letter-spacing:0.16em;color:rgba(79,142,247,0.7);text-transform:uppercase;}
.proj-pill{padding:2px 10px;border:1px solid rgba(79,142,247,0.35);border-radius:2px;font-family:'IBM Plex Mono',monospace;font-size:9px;letter-spacing:0.08em;color:#4F8EF7;}
.proj-title{font-family:'Syne',sans-serif;font-size:23px;font-weight:500;color:#F0F0F0;line-height:1.2;margin-bottom:12px;letter-spacing:-0.015em;}
.proj-desc{font-size:14px;font-weight:300;color:rgba(240,240,240,0.6);line-height:1.85;margin-bottom:22px;}
.proj-stack{display:flex;flex-wrap:wrap;gap:6px;}
.p-chip{padding:4px 10px;border:1px solid rgba(79,142,247,0.18);border-radius:2px;font-family:'IBM Plex Mono',monospace;font-size:10px;color:rgba(240,240,240,0.45);transition:all .2s;}
.proj:hover .p-chip{border-color:rgba(79,142,247,0.4);color:rgba(79,142,247,0.8);}

#achievements{background:#383838;}
.ach-grid{display:grid;grid-template-columns:1fr 1fr;gap:2px;}
.ach{background:#2e2e2e;padding:40px;position:relative;overflow:hidden;transition:background .3s;}
.ach:hover{background:#383838;}
.ach::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,#4F8EF7,rgba(79,142,247,0.3),transparent);transform:scaleX(0);transform-origin:left;transition:transform .45s;}
.ach:hover::before{transform:scaleX(1);}
.ach-icon{font-size:30px;margin-bottom:16px;display:block;}
.ach-cat{font-family:'IBM Plex Mono',monospace;font-size:10px;letter-spacing:0.15em;color:rgba(79,142,247,0.7);text-transform:uppercase;margin-bottom:10px;}
.ach-title{font-family:'Syne',sans-serif;font-size:19px;font-weight:500;color:#F0F0F0;line-height:1.3;margin-bottom:10px;letter-spacing:-0.01em;}
.ach-desc{font-size:13px;font-weight:300;color:rgba(240,240,240,0.6);line-height:1.8;}
.ach-n{position:absolute;bottom:16px;right:22px;font-family:'Syne',sans-serif;font-size:80px;font-weight:700;color:rgba(240,240,240,0.04);line-height:1;user-select:none;}
.ach-full{grid-column:1/-1;}

#certs{background:#383838;padding-top:0;}
.cert-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;}
.cert{padding:24px 26px;background:#2e2e2e;transition:background .3s;position:relative;overflow:hidden;display:flex;flex-direction:column;gap:8px;}
.cert:hover{background:#383838;}
.cert::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,#4F8EF7,transparent);transform:scaleX(0);transform-origin:left;transition:transform .4s;}
.cert:hover::after{transform:scaleX(1);}
.cert-org{font-family:'IBM Plex Mono',monospace;font-size:10px;letter-spacing:0.14em;color:rgba(79,142,247,0.7);text-transform:uppercase;}
.cert-name{font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:#F0F0F0;line-height:1.35;letter-spacing:-0.01em;}
.cert-note{font-size:12px;color:rgba(79,142,247,0.6);font-family:'IBM Plex Mono',monospace;}

#contact{background:#2e2e2e;display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start;}
.contact-h{font-family:'Syne',sans-serif;font-size:clamp(34px,5vw,56px);font-weight:700;letter-spacing:-0.025em;line-height:1;color:#F0F0F0;margin-bottom:16px;}
.contact-h span{color:#4F8EF7;}
.contact-sub{font-size:15px;font-weight:300;color:rgba(240,240,240,0.6);line-height:1.85;margin-bottom:40px;}
.clinks{display:flex;flex-direction:column;gap:2px;}
.clink{display:flex;align-items:center;gap:16px;padding:16px 20px;background:#383838;text-decoration:none;transition:all .25s;position:relative;overflow:hidden;}
.clink::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:#4F8EF7;transform:scaleY(0);transition:transform .25s;}
.clink:hover{background:#424242;padding-left:28px;}
.clink:hover::before{transform:scaleY(1);}
.clink-ic{width:34px;height:34px;background:#424242;border-radius:3px;display:flex;align-items:center;justify-content:center;font-family:'IBM Plex Mono',monospace;font-size:12px;color:rgba(240,240,240,0.6);flex-shrink:0;transition:background .25s;}
.clink:hover .clink-ic{background:#4F8EF7;color:#fff;}
.clink-label{font-family:'IBM Plex Mono',monospace;font-size:9px;letter-spacing:0.14em;color:rgba(240,240,240,0.35);text-transform:uppercase;}
.clink-val{font-size:13px;color:rgba(240,240,240,0.65);transition:color .25s;}
.clink:hover .clink-val{color:#F0F0F0;}

.form{display:flex;flex-direction:column;gap:14px;}
.frow{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.fg{display:flex;flex-direction:column;gap:7px;}
.flabel{font-family:'IBM Plex Mono',monospace;font-size:10px;letter-spacing:0.14em;color:rgba(240,240,240,0.4);text-transform:lowercase;}
.fin,.fta{background:#383838;border:1px solid rgba(79,142,247,0.2);color:#F0F0F0;font-family:'Inter',sans-serif;font-size:14px;font-weight:300;padding:13px 16px;outline:none;border-radius:3px;transition:border-color .2s;width:100%;}
.fin::placeholder,.fta::placeholder{color:rgba(240,240,240,0.25);}
.fin:focus,.fta:focus{border-color:rgba(79,142,247,0.6);}
.fta{resize:none;height:120px;}
.fsub{display:inline-flex;align-items:center;gap:8px;padding:14px 34px;background:#4F8EF7;color:#fff;font-family:'Syne',sans-serif;font-size:14px;font-weight:700;border:none;border-radius:3px;cursor:pointer;transition:all .25s;}
.fsub:hover{background:#3a7bd5;transform:translateY(-2px);box-shadow:0 10px 28px rgba(79,142,247,0.3);}

footer{padding:28px 60px;border-top:1px solid rgba(79,142,247,0.1);display:flex;justify-content:space-between;align-items:center;background:#2e2e2e;}
.fl{font-family:'IBM Plex Mono',monospace;font-size:11px;color:rgba(240,240,240,0.3);}
.fl b{color:#4F8EF7;}
.fr{display:flex;gap:24px;}
.fr a{font-family:'IBM Plex Mono',monospace;font-size:11px;color:rgba(240,240,240,0.35);text-decoration:none;transition:color .2s;}
.fr a:hover{color:#4F8EF7;}

.r{opacity:0;transform:translateY(20px);transition:opacity .75s ease,transform .75s ease;}
.r.v{opacity:1;transform:none;}
@keyframes up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}

@media(max-width:1000px){
  nav{padding:16px 24px;}
  .navlinks{display:none;}
  #hero{min-height:auto;}
  .hero-l{padding:100px 24px 52px;}
  .sec{padding:80px 24px;}
  hr.sep{margin:0 24px;}
  #about{grid-template-columns:1fr;gap:48px;}
  .proj{grid-template-columns:1fr;}
  .proj.rev{direction:ltr;}
  .ach-grid,.cert-grid,.frow{grid-template-columns:1fr;}
  #contact{grid-template-columns:1fr;gap:48px;}
  footer{flex-direction:column;gap:12px;padding:20px 24px;}
  .skill-tabs{flex-wrap:wrap;}
  .ach-full{grid-column:1;}
}
`;

const PANELS = [
  {
    id: 'ai',
    label: 'AI & ML',
    title: 'AI & Machine Learning',
    desc: 'My core domain — classical ML to cutting-edge LLMs and neural architectures.',
    bars: [
      ['Machine Learning', 92],
      ['Deep Learning', 86],
      ['NLP & LLMs', 80],
      ['LSTM / Time Series', 83],
      ['Prompt Engineering', 84],
    ],
  },
  {
    id: 'lang',
    label: 'Languages',
    title: 'Programming Languages',
    desc: 'Python is home. C++ for hardware. JS for the web.',
    bars: [
      ['Python', 93],
      ['C++', 79],
      ['JavaScript', 74],
      ['SQL / PL-SQL', 76],
    ],
  },
  {
    id: 'fw',
    label: 'Frameworks',
    title: 'Frameworks & Libraries',
    desc: 'The toolkit I reach for to build and ship fast.',
    tags: [
      'TensorFlow',
      'Keras',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Scikit-learn',
      'React',
      'Flask',
      'REST APIs',
    ],
  },
  {
    id: 'tools',
    label: 'Tools & CS',
    title: 'Tools & Core CS',
    desc: 'The fundamentals that make everything else possible.',
    tags: [
      'Git & GitHub',
      'Docker',
      'MongoDB',
      'DSA',
      'OOP',
      'Operating Systems',
      'Computer Networks',
      'DBMS',
    ],
  },
];

function Cursor() {
  const d = useRef(),
    r = useRef();
  useEffect(() => {
    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0;
    const mv = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (d.current) {
        d.current.style.left = mx + 'px';
        d.current.style.top = my + 'px';
      }
    };
    document.addEventListener('mousemove', mv);
    const af = () => {
      rx += (mx - rx) * 0.1;
      ry += (my - ry) * 0.1;
      if (r.current) {
        r.current.style.left = rx + 'px';
        r.current.style.top = ry + 'px';
      }
      requestAnimationFrame(af);
    };
    af();
    const on = () => {
      d.current?.classList.add('h');
      r.current?.classList.add('h');
    };
    const off = () => {
      d.current?.classList.remove('h');
      r.current?.classList.remove('h');
    };
    document
      .querySelectorAll('a,button,.proj,.ach,.cert,.tg,.sk-tag,.stab,.acard')
      .forEach((el) => {
        el.addEventListener('mouseenter', on);
        el.addEventListener('mouseleave', off);
      });
    return () => document.removeEventListener('mousemove', mv);
  }, []);
  return (
    <>
      <div className="cd" ref={d} />
      <div className="cr" ref={r} />
    </>
  );
}

function SkillPanel({ panel, visible }) {
  const ref = useRef();
  useEffect(() => {
    if (visible && ref.current)
      setTimeout(
        () =>
          ref.current
            ?.querySelectorAll('.bar-fill')
            .forEach((b) => b.classList.add('on')),
        80
      );
    else
      ref.current
        ?.querySelectorAll('.bar-fill')
        .forEach((b) => b.classList.remove('on'));
  }, [visible]);
  if (!visible) return null;
  return (
    <div className="spanel" ref={ref}>
      <div className="sp-title">{panel.title}</div>
      <div className="sp-desc">{panel.desc}</div>
      {panel.bars && (
        <div className="bars">
          {panel.bars.map(([n, p]) => (
            <div className="bar" key={n}>
              <div className="bar-top">
                <span className="bar-name">{n}</span>
                <span className="bar-pct">{p}%</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${p}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
      {panel.tags && (
        <div className="skill-tags">
          {panel.tags.map((t) => (
            <span className="sk-tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Portfolio() {
  const [tab, setTab] = useState('ai');
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('v'), i * 65);
          } else {
            e.target.classList.remove('v');
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.r').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const projects = [
    {
      icon: '📈',
      tag: 'fintech · ai advisory',
      idx: '01',
      badge: 'featured',
      rev: false,
      title: 'FinTrack — AI Stock Advisory',
      desc: 'LSTM deep learning predicts next-day stock prices. Combines real-time market data, LLM-powered news sentiment, and portfolio tracking into explainable, personalised financial guidance.',
      stack: ['Python', 'Flask', 'LSTM', 'LLMs', 'React', 'REST APIs'],
      live: 'https://stock-advisor-ai-zpua.vercel.app',
    },
    {
      icon: '🏠',
      tag: 'iot · patented · ongoing',
      idx: '02',
      badge: 'patented',
      rev: true,
      title: 'Smart Home Automation',
      desc: 'ML-powered curtain system on ESP32 + Arduino. Learns user habits and adjusts to ambient light automatically — a project that earned an officially published Indian patent.',
      stack: ['Python', 'ML', 'IoT', 'ESP32', 'Arduino'],
    },
    {
      icon: '📄',
      tag: 'nlp · document ai',
      idx: '03',
      badge: null,
      rev: false,
      title: 'PDF Heading Extractor',
      desc: 'Offline multilingual PDF heading extraction via rule-based logic and OCR. Fully Dockerized — no internet needed, no data leaves the machine. Enterprise-grade deployment.',
      stack: ['Python', 'OCR', 'Text Processing', 'Docker'],
    },
    {
      icon: '💰',
      tag: 'data science · analytics',
      idx: '04',
      badge: null,
      rev: true,
      title: 'Expense Tracker & Analytics',
      desc: 'Python finance tool with Pandas analytics and Matplotlib visualisations. Turns raw spending data into clean, actionable dashboards with automated summary reports.',
      stack: ['Python', 'Pandas', 'Matplotlib', 'Data Analysis'],
    },
  ];

  const achs = [
    {
      icon: '🏆',
      cat: 'Patent · India',
      n: '01',
      title: 'AI-Powered Adaptive Curtain Control',
      desc: 'IoT + ML smart curtain that learns habits and adapts to ambient light. Published as official IP — from idea to registered patent.',
    },
    {
      icon: '🤖',
      cat: 'Patent · Germany & India',
      n: '02',
      title: 'Modular Foldable Rescue Robot',
      desc: 'Reconfigurable robotic system for detecting and evacuating humans from hazardous environments. AI-driven, internationally patented before 3rd year.',
    },
    {
      icon: '🥇',
      cat: 'Winner · 2025',
      n: '03',
      title: 'Project Expo 2025 — Second Place',
      desc: 'Won university expo for swarm-based reconfiguration in modular robotics. Recognised for breakthrough innovation in autonomous adaptive systems.',
    },
    {
      icon: '⭐',
      cat: 'University Award · 2025',
      n: '04',
      title: 'Student Excellence Award — MUJ',
      desc: 'Awarded by Manipal University Jaipur for patent achievements and innovative AI work — one of the highest honours for undergraduates.',
    },
  ];

  return (
    <>
      <style>{css}</style>
      <Cursor />
      <nav>
        <div className="logo">
          anushka<span>.</span>dev
        </div>
        <ul className="navlinks">
          <li>
            <a href="#about">about</a>
          </li>
          <li>
            <a href="#skills">skills</a>
          </li>
          <li>
            <a href="#projects">projects</a>
          </li>
          <li>
            <a href="#achievements">achievements</a>
          </li>
          <li>
            <a href="#contact">contact</a>
          </li>
        </ul>
        <a href="#contact" className="navcta">
          let's talk
        </a>
      </nav>

      <section id="hero">
        <div className="hero-l">
          <div className="hero-grid" />
          <div className="hero-glow" />
          <p className="hero-eyebrow">
            ai/ml engineer · patent holder · muj '27
          </p>
          <h1 className="hero-name">
            <span className="n1">Anushka </span>
            <span className="n2">Jindal.</span>
          </h1>
          <p className="hero-desc">
            I build <strong>AI systems that actually think</strong> — from LSTM
            stock engines to <em>internationally patented</em> IoT robotics. 3rd
            year B.Tech student .
          </p>
          <div className="hero-btns">
            <a href="#projects" className="btn-main">
              View my work ↓
            </a>
            <a href="#contact" className="btn-ghost">
              Get in touch
            </a>
          </div>
          <div className="hero-stats">
            <div className="hstat">
              <div className="hstat-n">2</div>
              <div className="hstat-l">Patents</div>
            </div>
            <div className="hstat">
              <div className="hstat-n">5+</div>
              <div className="hstat-l">Projects</div>
            </div>
            <div className="hstat">
              <div className="hstat-n">7+</div>
              <div className="hstat-l">Certs</div>
            </div>
          </div>
        </div>
      </section>

      <div className="mq">
        <div className="mq-t">
          {[
            'Machine Learning',
            'Deep Learning',
            'NLP',
            'LLMs',
            'IoT',
            'Robotics',
            'Patent Holder',
            'TensorFlow',
            'Python',
            'React',
            'Docker',
            'Computer Vision',
          ].map((t, i) => (
            <s key={i}>
              {t}
              <span className="dot"> ◆ </span>
            </s>
          ))}
          {[
            'Machine Learning',
            'Deep Learning',
            'NLP',
            'LLMs',
            'IoT',
            'Robotics',
            'Patent Holder',
            'TensorFlow',
            'Python',
            'React',
            'Docker',
            'Computer Vision',
          ].map((t, i) => (
            <s key={i + 20}>
              {t}
              <span className="dot"> ◆ </span>
            </s>
          ))}
        </div>
      </div>

      <section id="about" className="sec">
        <div className="about-l">
          <div className="label r" data-n="01">
            about me
          </div>
          <h2 className="title r">
            Hi, I'm Anushka.
            <br />
            <em>Nice to meet you.</em>
          </h2>
          <p className="ap r">
            I'm a <strong>B.Tech CS student</strong> at Manipal University
            Jaipur, specialising in{' '}
            <span className="hl">
              Artificial Intelligence & Machine Learning
            </span>
            , graduating 2027. But I've never waited for a degree to start
            building.
          </p>
          <p className="ap r">
            I hold <strong>two patents</strong> — one granted in{' '}
            <strong>Germany</strong> — won a Project Expo, and received the
            Student Excellence Award, all before finishing my third year. The
            things most people chase after graduation, I'm doing now.
          </p>
          <p className="ap r">
            What drives me is where{' '}
            <span className="hl">intelligent software</span> meets{' '}
            <span className="hl">physical hardware</span>. Markets, rescue
            robots, document AI — I'm drawn to problems that are{' '}
            <strong>hard and worth solving.</strong>
          </p>
          <blockquote className="pullq r">
            "I don't just study AI — I ship it."
          </blockquote>
          <div className="tagrow r">
            {[
              'AI/ML',
              'Deep Learning',
              'NLP & LLMs',
              'Prompt Eng.',
              'IoT',
              'Robotics',
              'Data Science',
              'Full Stack',
            ].map((t) => (
              <span key={t} className="tg">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="about-cards">
          {[
            {
              l: 'Education',
              t: 'Manipal University Jaipur',
              s: 'B.Tech · CS · AI & ML Specialization',
              m: '2023 – 2027 · 3rd Year · Rajasthan',
            },
            {
              l: 'Experience',
              t: 'Deloitte Virtual Internship',
              s: 'Python, algorithms, data analysis & enterprise documentation',
              m: 'Australia · Virtual · Tech Program',
            },
            {
              l: 'Status',
              t: 'Open to Opportunities',
              s: 'Internships, research collabs & AI/ML projects',
              m: 'Remote · Hybrid · Jaipur',
            },
            {
              l: 'Contact',
              t: 'anushka09092004@gmail.com',
              s: '+91 9040000749',
              m: 'github: AnushkaJindal09',
            },
          ].map((c) => (
            <div key={c.l} className="acard r">
              <div className="ac-label">{c.l}</div>
              <div className="ac-title">{c.t}</div>
              <div className="ac-sub">{c.s}</div>
              <div className="ac-meta">{c.m}</div>
            </div>
          ))}
        </div>
      </section>

      <hr className="sep" />

      <section id="skills" className="sec">
        <div className="label r" data-n="02">
          tech stack
        </div>
        <h2 className="title r">
          What I <em>work with.</em>
        </h2>
        <div className="skill-tabs r">
          {PANELS.map((p) => (
            <button
              key={p.id}
              className={`stab${tab === p.id ? ' on' : ''}`}
              onClick={() => setTab(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
        {PANELS.map((p) => (
          <SkillPanel key={p.id} panel={p} visible={tab === p.id} />
        ))}
      </section>

      <hr className="sep" />

      <section id="projects" className="sec">
        <div className="label r" data-n="03">
          selected work
        </div>
        <h2 className="title r">
          Projects that <em>actually ship.</em>
        </h2>
        <div className="proj-list">
          {projects.map((p, i) => (
            <div key={i} className={`proj r${p.rev ? ' rev' : ''}`}>
              <div className="proj-vis">
                <div className="proj-vis-n">0{p.idx}</div>
                <div className="proj-vis-icon">{p.icon}</div>
                <div className="proj-vis-tag">{p.tag}</div>
                <div className="proj-sep" />
              </div>
              <div className="proj-body">
                <div className="proj-meta">
                  <span className="proj-idx">project_{p.idx}</span>
                  {p.badge && <span className="proj-pill">{p.badge}</span>}
                </div>

                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-desc">{p.desc}</p>

                <div className="proj-stack">
                  {p.stack.map((s) => (
                    <span key={s} className="p-chip">
                      {s}
                    </span>
                  ))}
                </div>

                {/* 🔥 YAHI ADD KIYA HAI — TOUCH MAT KARNA BAS LINK DAALNA */}
                {p.live && (
                  <div style={{ marginTop: '20px' }}>
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-main"
                    >
                      Live Demo ↗
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="achievements" className="sec">
        <div className="label r" data-n="04">
          recognition
        </div>
        <h2 className="title r">
          What I've <em>earned.</em>
        </h2>
        <div className="ach-grid">
          {achs.map((a) => (
            <div key={a.n} className="ach r">
              <span className="ach-icon">{a.icon}</span>
              <div className="ach-cat">{a.cat}</div>
              <h3 className="ach-title">{a.title}</h3>
              <p className="ach-desc">{a.desc}</p>
              <div className="ach-n">{a.n}</div>
            </div>
          ))}
          <div className="ach ach-full r">
            <span className="ach-icon">🎖️</span>
            <div className="ach-cat">NPTEL · Top 5% Nationally</div>
            <h3 className="ach-title">
              Silver Badge — Introduction to Machine Learning
            </h3>
            <p className="ach-desc">
              Scored 75% in NPTEL's Intro to Machine Learning, earning a Silver
              Badge and placing in the top 5% of all national participants
              across India.
            </p>
            <div className="ach-n">05</div>
          </div>
        </div>
      </section>
      <section id="certs" className="sec" style={{ paddingTop: 0 }}>
        <div className="label r" data-n="05" style={{ marginBottom: 32 }}>
          certifications
        </div>
        <div className="cert-grid">
          {[
            { org: 'NPTEL', name: 'Design & Analysis of Algorithms' },
            { org: 'CodeChef', name: 'Data Structures & Algorithms' },
            { org: 'Microsoft', name: 'AI/ML Fundamentals' },
            {
              org: 'NPTEL',
              name: 'Intro to Machine Learning',
              note: 'Silver Badge · Top 5%',
            },
            { org: 'Oracle', name: 'Database Design, SQL & PL/SQL' },
            { org: 'IBM', name: 'Generative AI · AI Engineering · ML' },
          ].map((c) => (
            <div key={c.name} className="cert r">
              <div className="cert-org">{c.org}</div>
              <div className="cert-name">{c.name}</div>
              {c.note && <div className="cert-note">{c.note}</div>}
            </div>
          ))}
        </div>
      </section>

      <hr className="sep" />

      <section id="contact" className="sec">
        <div>
          <div className="label r" data-n="06">
            get in touch
          </div>
          <h2 className="contact-h r">
            Let's build
            <br />
            <span>something great.</span>
          </h2>
          <p className="contact-sub r">
            Research collab, internship, project pitch, or just a good chat
            about AI — I'm always open.
          </p>
          <div className="clinks">
            {[
              {
                ic: '✉',
                l: 'email',
                v: 'anushka09092004@gmail.com',
                h: 'mailto:anushka09092004@gmail.com',
              },
              { ic: '☎', l: 'phone', v: '+91 9040000749', h: 'tel:9040000749' },
              {
                ic: 'in',
                l: 'linkedin',
                v: 'anushka-jindal-a6346227a',
                h: 'https://linkedin.com/in/anushka-jindal-a6346227a',
              },
              {
                ic: 'gh',
                l: 'github',
                v: 'AnushkaJindal09',
                h: 'https://github.com/AnushkaJindal09',
              },
            ].map((c) => (
              <a
                key={c.l}
                href={c.h}
                target={c.h.startsWith('http') ? '_blank' : undefined}
                className="clink r"
              >
                <div className="clink-ic">{c.ic}</div>
                <div>
                  <div className="clink-label">{c.l}</div>
                  <div className="clink-val">{c.v}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className="form">
          <div className="frow">
            <div className="fg">
              <label className="flabel">name</label>
              <input type="text" className="fin" placeholder="Your name" />
            </div>
            <div className="fg">
              <label className="flabel">email</label>
              <input type="email" className="fin" placeholder="you@email.com" />
            </div>
          </div>
          <div className="fg">
            <label className="flabel">subject</label>
            <input
              type="text"
              className="fin"
              placeholder="What's this about?"
            />
          </div>
          <div className="fg">
            <label className="flabel">message</label>
            <textarea
              className="fta"
              placeholder="Tell me about your idea or opportunity..."
            />
          </div>
          <button
            className="fsub"
            onClick={() => {
              setSent(true);
              setTimeout(() => setSent(false), 2500);
            }}
          >
            {sent ? '✓ Message sent!' : 'Send message →'}
          </button>
        </div>
      </section>

      <footer>
        <div className="fl">
          <b>Anushka Jindal</b> · 2025
        </div>
        <div className="fr">
          <a href="https://github.com/AnushkaJindal09" target="_blank">
            github
          </a>
          <a
            href="https://linkedin.com/in/anushka-jindal-a6346227a"
            target="_blank"
          >
            linkedin
          </a>
          <a href="mailto:anushka09092004@gmail.com">email</a>
        </div>
      </footer>
    </>
  );
}
