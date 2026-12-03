// Chạy: node prototype/flow-test.js — kiểm luồng A/B/C bằng DOM giả, không cần trình duyệt.
const fs=require('fs'),assert=require('assert');
const els={};const el=id=>els[id]||(els[id]={innerHTML:'',textContent:'',style:{},scrollTop:0,scrollHeight:0,scrollIntoView(){} ,classList:{toggle(){}}});
global.document={getElementById:el,body:{classList:{toggle(){}}}};
global.location={search:'?order=BCA&f=1'};
global.setTimeout=(f)=>{global._t=f;return 1};global.clearTimeout=()=>{};
const html=fs.readFileSync(require('path').join(__dirname,'index.html'),'utf8');eval(html.split('<script>')[1].split('</script>')[0]+';global.T={S:()=>S,go,toInteract,startB,markB,finish,back,submitC,stopC,askA,show,set,undoB}');
const P=()=>el('panel').innerHTML;
assert(P().includes('Phương án B · Cùng AI rà')&&P().includes('Bài của bạn'));// mở link là vào thẳng tab đầu
T.toInteract();assert(P().includes('Phân tích bài'));
T.startB();assert(P().includes('Dừng'));_t();assert(P().includes('Bản đồ bài nộp'));
T.show(2);assert(el('viewer').innerHTML.includes('id="c25" class="hl"'));
T.markB(2,'bad');T.set(0,'edit','x',1);T.undoB(0);
T.finish(true);assert(P().includes('Đã nộp')&&P().includes('Bạn báo AI sai'));
T.back();assert(P().includes('Bản đồ bài nộp'));T.finish(true);
T.go(1);T.toInteract();T.submitC();_t();assert(P().includes('1 điểm cần bạn xem'));
T.finish(false);assert(P().includes('hoãn nộp'.replace('h','H'))||P().includes('Đã hoãn nộp'));
T.go(2);T.toInteract();T.askA(1);assert(P().includes('+84'));T.finish(true);
assert(P().includes('thử đủ cả 3'));
T.go(0);assert(P().includes('Đã nộp')&&P().includes('Bạn báo AI sai'));// chuyển tab giữ nguyên trạng thái
assert(el('tabs').innerHTML.includes('B · Cùng AI rà (đã xong)'));
assert(el('fac').innerHTML.includes('HOÀN TÁC NỘP'));
console.log('FLOW_OK');
