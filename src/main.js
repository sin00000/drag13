const a = document.querySelector('#a')
const aa = document.querySelector('#aa')
if (aa) {
    aa.ontouchstart = (e) => {
        a.style.background = "cornflowerblue";
    };
    aa.ontouchmove = (e) => {
        a.style.background = "darkblue";
        const a1 = e.touches[0];
        aa.style.left = `${a1.clientX - 40}px`;
        aa.style.top = `${a1.clientY - 40}px`;
    };
    aa.ontouchend = (e) => {
        a.style.background = "cornflowerblue";
    };
}

const bb = document.querySelector('#bb')
if (bb) {
    bb.ontouchstart = (b) => {
        bb.style.opacity = 1
    };
    bb.ontouchmove = (b) => {
        bb.style.opacity = 0.1
        const b1 = b.touches[0];
        bb.style.left = `${b1.clientX - 40}px`;
        bb.style.top = `${b1.clientY - 40}px`;
    };
    bb.ontouchend = (b) => {
        bb.style.opacity = 0.5
    };
}

const cc = document.querySelector('#cc')
if (cc) {
    cc.ontouchstart = (c) => {

    };
    cc.ontouchmove = (c) => {
        let cc1 = Math.floor(Math.random() * 100 + 1);
        let cc2 = Math.floor(Math.random() * 100 + 1);
        let cc3 = Math.floor(Math.random() * 10 + 1);
        cc.style.textShadow = `${cc1}px ${cc2}px ${cc3}px rgb(120, 113, 136)`;
        const c1 = c.touches[0];
        cc.style.left = `${c1.clientX - 40}px`;
        cc.style.top = `${c1.clientY - 40}px`;
    };
    cc.ontouchend = (c) => {
        let cc1 = Math.floor(Math.random() * 100 + 1);
        let cc2 = Math.floor(Math.random() * 100 + 1);
        let cc3 = Math.floor(Math.random() * 10 + 1);
        cc.style.textShadow = `${cc1}px ${cc2}px ${cc3}px rgb(120, 113, 136)`;
    };
}

const dd = document.querySelector('#dd')
if (dd) {
    dd.ontouchstart = (d) => {
        dd.style.height = '100px';
        dd.style.width = '100px';
    };
    dd.ontouchmove = (d) => {
        dd.style.height = '200px';
        dd.style.width = '200px';
        const d1 = d.touches[0];
        dd.style.left = `${d1.clientX - 100}px`;
        dd.style.top = `${d1.clientY - 100}px`;
    };
    dd.ontouchend = (d) => {
        dd.style.height = '100px';
        dd.style.width = '100px';
    };
}

const ee = document.querySelector('#ee')
if (ee) {
    ee.ontouchstart = (a) => {

    };
    ee.ontouchmove = (a) => {
        const ee1 = Math.floor(Math.random() * 359 + 1);
        ee.style.transform = `rotate(${ee1}deg)`;
        const e1 = a.touches[0];
        ee.style.left = `${e1.clientX - 45}px`;
        ee.style.top = `${e1.clientY - 45}px`;
    };
    ee.ontouchend = (a) => {
    };
}

const ff = document.querySelector('#ff')
if (ff) {
    ff.ontouchstart = (f) => {

    };
    ff.ontouchmove = (f) => {
        ff.classList.add('blur');
        const f1 = f.touches[0];
        ff.style.left = `${f1.clientX - 60}px`;
        ff.style.top = `${f1.clientY - 60}px`;
    };
    ff.ontouchend = (f) => {
        ff.classList.remove('blur');
    };
}

const gg = document.querySelector('#gg')
if (gg) {
    gg.ontouchstart = (g) => {

    };
    gg.ontouchmove = (g) => {
        const gg1 = Math.floor(Math.random() * 95 + 5);
        gg.style.borderRadius = gg1 + '%';
        const g1 = g.touches[0];
        gg.style.left = `${g1.clientX - 45}px`;
        gg.style.top = `${g1.clientY - 45}px`;
    };
    gg.ontouchend = (f) => {

    };
}

// 휴식... //

const hh = document.querySelector('#hh')
if (hh) {
    hh.ontouchstart = (h) => {

    };
    hh.ontouchmove = (h) => {
        hh.classList.add('shine');
        const h1 = h.touches[0];
        hh.style.left = `${h1.clientX - 55}px`;
        hh.style.top = `${h1.clientY - 55}px`;
    };
    hh.ontouchend = (h) => {
        hh.classList.remove('shine');
    };
}

const ii = document.querySelector('#ii')
if (ii) {
    ii.ontouchstart = (i) => {
        ii.classList.add('color');
    };
    ii.ontouchmove = (i) => {
        const i1 = i.touches[0];
        ii.style.left = `${i1.clientX - 50}px`;
        ii.style.top = `${i1.clientY - 50}px`;
    };
    ii.ontouchend = (i) => {
        ii.classList.remove('color');
    };
}

const jj = document.querySelector('#jj')
if (jj) {
    jj.ontouchstart = (j) => {
        jj.innerText = '으아아아ㅏㅇ앙아아아아ㅏ아아아아아아아아아아아ㅇ악!!!!!!!!!!!!'
    };
    jj.ontouchmove = (j) => {

        const j1 = j.touches[0];
        jj.style.left = `${j1.clientX - 45}px`;
        jj.style.top = `${j1.clientY - 45}px`;
    };
    jj.ontouchend = (j) => {
        jj.innerText = '옮기지 말라고 했죠?'
    };
}

const kk = document.querySelector('#kk')
if (kk) {
    kk.ontouchstart = (k) => {
    };
    kk.ontouchmove = (k) => {
        const kk1 = ['Arial', 'Verdana', 'Helvetica', 'Times New Roman', 'Courier New', 'Georgia', 'Palatino', 'Garamond', 'Bookman', 'Comic Sans MS', 'Trebuchet MS', 'Arial Black', 'Impact'];
        const kk2 = kk1[Math.floor(Math.random() * kk1.length)];
        kk.style.fontFamily = kk2;
        const k1 = k.touches[0];
        kk.style.left = `${k1.clientX - 90}px`;
        kk.style.top = `${k1.clientY - 90}px`;
    };
    kk.ontouchend = (k) => {

    };
}

//점 증식 어떻게하지

const ll = document.querySelector('#ll')
if (ll) {
    ll.ontouchstart = (l) => {

    };
    ll.ontouchmove = (l) => {

        const l1 = l.touches[0];
        ll.style.left = `${l1.clientX - 45}px`;
        ll.style.top = `${l1.clientY - 45}px`;

        const ll1 = document.createElement('div');
        ll1.classList.add('dot');
        ll1.style.left = `${l1.clientX - 45}px`;
        ll1.style.top = `${l1.clientY - 45}px`;
        document.body.appendChild(ll1);
        setTimeout(() => {
            ll1.remove();
        }, 2000);
    };
    ll.ontouchend = (l) => {
    };
}


const nn = document.querySelector('#nn')
let n1 = 0;
if (nn) {
    nn.ontouchstart = (n) => {
        n1 = n1 + 1;
        nn.innerText = '옮긴 횟수:' + n1;
    };
    nn.ontouchmove = (n) => {
        const n1 = n.touches[0];
        nn.style.left = `${n1.clientX - 45}px`;
        nn.style.top = `${n1.clientY - 45}px`;
    };
    nn.ontouchend = (n) => {
    };
}
