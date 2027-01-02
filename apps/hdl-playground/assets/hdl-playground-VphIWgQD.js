const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./bundle-CEKnJs4H.js","./codemirror-DlsnGOJC.js","./rtl-diagram-BJf37Bme.js","./elk-layout-C3B6ssv_.js","./logic-diagram-DgUG_6y0.js","./test-runner-C5uC5CjW.js"])))=>i.map(i=>d[i]);
var En=Object.defineProperty;var Sn=(o,i,e)=>i in o?En(o,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[i]=e;var f=(o,i,e)=>Sn(o,typeof i!="symbol"?i+"":i,e);import{S as Kt,D as qt,V as kn,E as Xt,H as Cn,t as yt,s as _n,R as Tn,C as ue,f as Ut,i as Mn,a as Zt,l as Bn,k as Me,b as Pn,h as Ln,c as Dn,d as $n,e as An,g as Nn,j as In,m as Rn,n as Fn}from"./codemirror-DlsnGOJC.js";const jn="modulepreload",Vn=function(o,i){return new URL(o,i).href},Be={},Mt=function(i,e,t){let n=Promise.resolve();if(e&&e.length>0){let r=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const l=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));n=r(e.map(d=>{if(d=Vn(d,t),d in Be)return;Be[d]=!0;const h=d.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!t)for(let m=l.length-1;m>=0;m--){const x=l[m];if(x.href===d&&(!h||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const v=document.createElement("link");if(v.rel=h?"stylesheet":jn,h||(v.as="script"),v.crossOrigin="",v.href=d,c&&v.setAttribute("nonce",c),document.head.appendChild(v),h)return new Promise((m,x)=>{v.addEventListener("load",m),v.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return n.then(r=>{for(const l of r||[])l.status==="rejected"&&s(l.reason);return i().catch(s)})};function me(o){return Number.isFinite(o)?Math.max(0,Math.trunc(o)):0}function Pe(o){return Number.isFinite(o)?Math.max(0,o):0}class On{constructor(){f(this,"states",new Map)}makeKey(i,e){return`${i}\0${e}`}save(i,e,t){this.states.set(this.makeKey(i,e),{anchor:me(t.anchor),head:me(t.head),scrollTop:Pe(t.scrollTop),scrollLeft:Pe(t.scrollLeft)})}get(i,e,t){const n=this.states.get(this.makeKey(i,e));if(!n)return null;const s=me(t);return{anchor:Math.min(n.anchor,s),head:Math.min(n.head,s),scrollTop:n.scrollTop,scrollLeft:n.scrollLeft}}deleteFile(i,e){this.states.delete(this.makeKey(i,e))}deleteProject(i){const e=`${i}\0`;for(const t of this.states.keys())t.startsWith(e)&&this.states.delete(t)}clear(){this.states.clear()}get size(){return this.states.size}}function Le(o,i){const e=i==="python"?4:2,t=o.split(/\r?\n/);let n=0,s=0;const r=new Map;let l=0;for(const d of t){if(!d.trim())continue;if(d.startsWith("	")){n+=1,l=0;continue}const h=d.match(/^( +)/);if(!h){l=0;continue}const u=h[1].length;s+=1;const g=Math.abs(u-l);g>0&&g<=8?r.set(g,(r.get(g)??0)+1):l===0&&u>0&&u<=8&&r.set(u,(r.get(u)??0)+1),l=u}if(n>s&&n>0)return{useTabs:!0,size:4};if(s===0)return{useTabs:!1,size:e};const a=r.get(2)??0,c=r.get(4)??0;return a===0&&c===0?{useTabs:!1,size:e}:c>a?{useTabs:!1,size:4}:a>c?{useTabs:!1,size:2}:{useTabs:!1,size:e}}const Wn=new Set(["abs","access","after","alias","all","and","architecture","array","assert","attribute","begin","block","body","buffer","bus","case","component","configuration","constant","disconnect","downto","else","elsif","end","entity","exit","file","for","function","generate","generic","group","guarded","if","impure","in","inertial","inout","is","label","library","linkage","literal","loop","map","mod","nand","new","next","nor","not","null","of","on","open","or","others","out","package","port","postponed","procedure","process","pure","range","record","register","reject","rem","report","return","rol","ror","select","severity","signal","shared","sla","sll","sra","srl","subtype","then","to","transport","type","unaffected","units","until","use","variable","wait","when","while","with","xnor","xor"]),Hn=new Set(["std_logic","std_logic_vector","std_ulogic","std_ulogic_vector","signed","unsigned","bit","bit_vector","boolean","integer","natural","positive","real","time","character","string"]),zn=new Set(["rising_edge","falling_edge","to_unsigned","to_signed","to_integer","resize","shift_left","shift_right","ieee","std_logic_1164","numeric_std"]),Gn=Kt.define({name:"vhdl",token(o){if(o.eatSpace())return null;if(o.match("--"))return o.skipToEnd(),"comment";if(o.match(/^[bBoOxXdD]"[^"]*"/))return"number";if(o.match(/^"([^"]|"")*"/)||o.match(/^'.'/))return"string";if(o.match(/^\d+#[0-9a-fA-F_]+#/)||o.match(/^\d[\d_]*(\.[\d_]+)?([eE][+-]?\d+)?/))return"number";if(o.match(/^(<=|:=|=>|\/=|>=|\*\*|<>)/))return"operator";if(o.match(/^[a-zA-Z_]\w*/)){const i=o.current().toLowerCase();return Wn.has(i)?"keyword":Hn.has(i)?"typeName":zn.has(i)?"builtin":"variableName"}return o.match(/^[+\-*/&=<>;:,()[\].']/)?"punctuation":(o.next(),null)}}),Un=new Set(["always","always_comb","always_ff","always_latch","and","assign","automatic","begin","break","case","casex","casez","const","continue","default","defparam","do","edge","else","end","endcase","endfunction","endgenerate","endmodule","endpackage","endtask","enum","export","for","forever","function","generate","genvar","if","iff","import","initial","inout","input","interface","localparam","modport","module","negedge","or","output","package","packed","parameter","posedge","priority","repeat","return","signed","static","struct","task","typedef","union","unique","unsigned","while"]),Yn=new Set(["bit","byte","int","integer","logic","longint","real","reg","shortint","string","time","tri","void","wand","wire","wor"]),qn=Kt.define({name:"verilog",startState(){return{inBlockComment:!1}},token(o,i){if(i.inBlockComment)return o.skipTo("*/")?(o.match("*/"),i.inBlockComment=!1):o.skipToEnd(),"comment";if(o.eatSpace())return null;if(o.match("/*"))return i.inBlockComment=!0,"comment";if(o.match("//"))return o.skipToEnd(),"comment";if(o.match(/^`[a-zA-Z_]\w*/))return"meta";if(o.match(/^\$[a-zA-Z_]\w*/))return"builtin";if(o.match(/^"([^"\\]|\\.)*"/))return"string";if(o.match(/^\d*'[sS]?[bB][01xXzZ?_]+/)||o.match(/^\d*'[sS]?[oO][0-7xXzZ?_]+/)||o.match(/^\d*'[sS]?[dD][0-9xXzZ?_]+/)||o.match(/^\d*'[sS]?[hH][0-9a-fA-FxXzZ?_]+/)||o.match(/^'[01xXzZ]/)||o.match(/^\d[\d_]*(\.[\d_]+)?([eE][+-]?\d+)?/))return"number";if(o.match(/^(<=|>=|==|!=|===|!==|&&|\|\||<<|>>|<<<|>>>|\+=|-=|\*\*|::)/))return"operator";if(o.match(/^[a-zA-Z_]\w*/)){const e=o.current();return Un.has(e)?"keyword":Yn.has(e)?"typeName":"variableName"}return o.match(/^[+\-*/%&|^~!<>=?:;,()[\]{}.@#]/)?"punctuation":(o.next(),null)}}),Xn=new Set(["and","as","assert","async","await","break","class","continue","def","del","elif","else","except","False","finally","for","from","global","if","import","in","is","lambda","None","nonlocal","not","or","pass","raise","return","True","try","while","with","yield"]),Jn=new Set(["bool","bytes","dict","enumerate","float","int","len","list","print","range","set","str","tuple","zip","Path","VUnit","cocotb","Clock","RisingEdge","FallingEdge","Timer"]),Kn=Kt.define({name:"python",startState(){return{tripleQuote:null}},token(o,i){if(i.tripleQuote){for(;!o.eol();){if(o.peek()==="\\"){o.next(),o.next();continue}if(o.match(i.tripleQuote))return i.tripleQuote=null,"string";o.next()}return"string"}if(o.eatSpace())return null;if(o.match("#"))return o.skipToEnd(),"comment";if(o.match(/^@[a-zA-Z_][\w.]*/))return"meta";if(o.match(/^[fFrRbBuU]{0,2}"""/))return i.tripleQuote='"""',"string";if(o.match(/^[fFrRbBuU]{0,2}'''/))return i.tripleQuote="'''","string";if(o.match(/^[fFrRbBuU]{0,2}"([^"\\]|\\.)*"/)||o.match(/^[fFrRbBuU]{0,2}'([^'\\]|\\.)*'/))return"string";if(o.match(/^0[xX][0-9a-fA-F_]+/)||o.match(/^0[bB][01_]+/)||o.match(/^0[oO][0-7_]+/)||o.match(/^\d[\d_]*(\.[\d_]+)?([eE][+-]?\d+)?/))return"number";if(o.match(/^(->|==|!=|<=|>=|\/\/|\*\*|<<|>>|\+=|-=|\*=|\/=|&=|\|=|\^=|:=)/))return"operator";if(o.match(/^[a-zA-Z_]\w*/)){const e=o.current();return Xn.has(e)?"keyword":Jn.has(e)?"builtin":"variableName"}return o.match(/^[+\-*/%&|^~<>!=?:;,()[\]{}.@]/)?"punctuation":(o.next(),null)}}),Zn=Kt.define({name:"markdown",startState(){return{inFence:!1}},token(o,i){if(o.sol()){if(o.match(/^\s*```/))return i.inFence=!i.inFence,o.skipToEnd(),"meta";if(i.inFence)return o.skipToEnd(),"string";if(o.match(/^#{1,6}\s+.*/))return"heading";if(o.match(/^\s*([-*+]|\d+\.)\s+/))return"keyword"}return i.inFence?(o.skipToEnd(),"string"):o.match(/^`[^`]+`/)?"monospace":o.match(/^\*\*[^*]+\*\*/)?"strong":o.match(/^\[[^\]]+\]\([^)]+\)/)?"link":(o.next(),null)}}),Qn=Kt.define({name:"json",startState(){return{inBlockComment:!1}},token(o,i){if(i.inBlockComment)return o.skipTo("*/")?(o.match("*/"),i.inBlockComment=!1):o.skipToEnd(),"comment";if(o.eatSpace())return null;if(o.match("/*"))return i.inBlockComment=!0,"comment";if(o.match("//"))return o.skipToEnd(),"comment";if(o.match(/^"([^"\\]|\\.)*"/)){const e=o.string.slice(o.pos);return/^\s*:/.test(e)?"keyword":"string"}return o.match(/^-?\d+(\.\d+)?([eE][+-]?\d+)?/)?"number":o.match(/^(true|false|null)\b/)?"builtin":o.match(/^[{}[\]:,]/)?"punctuation":(o.next(),null)}});function De(o){switch(o){case"vhdl":return Gn;case"verilog":case"systemverilog":return qn;case"python":return Kn;case"markdown":return Zn;case"json":return Qn;case"text":return[]}}const ts=200,$e=250,re=/\w/,es=/^\w+$/,ns=qt.mark({class:"cm-selectionMatch"});function ss(o,i,e,t,n,s,r,l,a,c,d){const h=n.length,u=t-i;let g=Math.max(e,d)-i;for(;g<=u-h&&c.length<a;){const v=o.indexOf(n,g);if(v===-1||v+h>u)break;const m=i+v,x=m+h;if(x>s&&m<r){g=Math.max(v+1,r-i);continue}if(l){const S=v>0?o[v-1]:"",b=v+h<o.length?o[v+h]:"";if(re.test(S)||re.test(b)){g=v+1;continue}}c.push({from:m,to:x}),d=x,g=v+h}return d}function Ae(o){const{selection:i,doc:e}=o.state;if(i.ranges.length!==1)return qt.none;const t=i.main;if(t.empty||t.to-t.from>ts)return qt.none;const n=e.sliceString(t.from,t.to);if(!n.trim()||/[\r\n]/.test(n))return qt.none;const s=e.length,r=t.from>0?e.sliceString(t.from-1,t.from):"",l=t.to<s?e.sliceString(t.to,t.to+1):"",a=es.test(n)&&!re.test(r)&&!re.test(l),c=[];let d=-1;for(const u of o.visibleRanges){if(u.to-u.from<n.length)continue;const g=Math.max(0,u.from-1),v=Math.min(s,u.to+1),m=e.sliceString(g,v);if(d=ss(m,g,u.from,u.to,n,t.from,t.to,a,$e,c,d),c.length>=$e)break}if(c.length===0)return qt.none;const h=new Tn;for(const u of c)h.add(u.from,u.to,ns);return h.finish()}function is(){return kn.fromClass(class{constructor(o){f(this,"decorations");this.decorations=Ae(o)}update(o){(o.selectionSet||o.docChanged||o.viewportChanged)&&(this.decorations=Ae(o.view))}},{decorations:o=>o.decorations})}function os(){const o=Xt.theme({"&":{height:"100%",backgroundColor:"var(--bg-primary, #ffffff)",color:"var(--text-primary, #111315)",fontFamily:"var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace)",fontSize:"12.5px",lineHeight:"1.55"},".cm-scroller":{overflow:"auto",fontFamily:"inherit"},".cm-content":{padding:"10px 0",caretColor:"var(--accent-primary, #1d4ed8)"},".cm-cursor, .cm-dropCursor":{borderLeftColor:"var(--accent-primary, #1d4ed8)",borderLeftWidth:"1.5px"},".cm-gutters":{backgroundColor:"var(--bg-secondary, #f5f6f8)",color:"var(--text-secondary, #5a6270)",borderRight:"1px solid var(--border-subtle, #dcdfe4)",fontSize:"11.5px",userSelect:"none"},".cm-activeLine":{backgroundColor:"color-mix(in srgb, var(--text-primary, #111315) 5%, transparent)"},".cm-activeLineGutter":{backgroundColor:"color-mix(in srgb, var(--text-primary, #111315) 8%, transparent)",color:"var(--text-primary, #111315)",fontWeight:"600"},".cm-selectionLayer":{zIndex:"2",pointerEvents:"none"},".cm-selectionBackground":{backgroundColor:"rgba(15, 23, 42, 0.14)"},"&.cm-focused .cm-selectionBackground":{backgroundColor:"rgba(29, 78, 216, 0.22)"},".cm-content ::selection":{backgroundColor:"rgba(29, 78, 216, 0.22)"},".cm-selectionMatch":{backgroundColor:"rgba(217, 119, 6, 0.18)",outline:"1px solid rgba(217, 119, 6, 0.65)",outlineOffset:"-1px",borderRadius:"1px"},'[data-theme="dark"] & .cm-selectionBackground':{backgroundColor:"rgba(148, 163, 184, 0.22)"},'[data-theme="dark"] &.cm-focused .cm-selectionBackground':{backgroundColor:"rgba(37, 99, 235, 0.42)"},'[data-theme="dark"] & .cm-content ::selection':{backgroundColor:"rgba(37, 99, 235, 0.42)"},'[data-theme="dark"] & .cm-selectionMatch':{backgroundColor:"rgba(245, 158, 11, 0.22)",outline:"1px solid rgba(251, 191, 36, 0.78)",outlineOffset:"-1px",borderRadius:"1px"},".cm-lintRange-error":{backgroundImage:"none",textDecoration:"underline wavy #c62828"},".cm-lintRange-warning":{backgroundImage:"none",textDecoration:"underline wavy #b45309"},".cm-tooltip":{backgroundColor:"var(--bg-secondary, #f5f6f8)",color:"var(--text-primary, #111315)",border:"1px solid var(--border-strong, #9ca3af)",borderRadius:"0px",boxShadow:"none",fontFamily:"var(--font-mono, monospace)",fontSize:"11.5px"},".cm-diagnostic":{padding:"4px 8px",borderLeft:"3px solid var(--border-strong, #9ca3af)"},".cm-diagnostic-error":{borderLeftColor:"#c62828"},".cm-diagnostic-warning":{borderLeftColor:"#b45309"}}),i=Cn.define([{tag:yt.keyword,color:"var(--accent-primary, #1d4ed8)",fontWeight:"600"},{tag:yt.typeName,color:"#0f766e",fontWeight:"600"},{tag:yt.standard(yt.variableName),color:"#7c2d12"},{tag:yt.comment,color:"var(--text-secondary, #6b7280)",fontStyle:"italic"},{tag:yt.number,color:"#9a3412"},{tag:yt.string,color:"#15803d"},{tag:yt.operator,color:"var(--text-primary, #111315)"},{tag:yt.meta,color:"#6d28d9"},{tag:yt.variableName,color:"var(--text-primary, #111315)"},{tag:yt.punctuation,color:"var(--text-secondary, #5a6270)"},{tag:yt.heading,color:"var(--accent-primary, #1d4ed8)",fontWeight:"700"},{tag:yt.strong,color:"var(--text-primary, #111315)",fontWeight:"700"},{tag:yt.monospace,color:"#0f766e"},{tag:yt.link,color:"var(--accent-primary, #1d4ed8)",textDecoration:"underline"}]);return[o,_n(i)]}function fe(o,i){const e=o.trim().toLowerCase();return e.includes(".")?e.endsWith(".vhd")||e.endsWith(".vhdl")?"vhdl":e.endsWith(".sv")||e.endsWith(".svh")?"systemverilog":e.endsWith(".v")||e.endsWith(".vh")?"verilog":e.endsWith(".py")?"python":e.endsWith(".md")||e.endsWith(".markdown")?"markdown":e.endsWith(".json")||e.endsWith(".wavedrom")?"json":"text":i}function rs(o){switch(o){case"vhdl":return"vhd";case"systemverilog":return"sv";case"verilog":return"v"}}function as(o){return o.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"hdl_project"}function ne(o){const i=Math.random().toString(36).slice(2,7);return`${as(o)}_${Date.now().toString(36)}_${i}`}function ls(o,i){const e=rs(i),t=ne(o),n="src_top",s="tst_tb_top";let r="",l="";i==="vhdl"?(r=`library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity top is
  port (
    clk_i   : in  std_logic;
    rst_n_i : in  std_logic;
    en_i    : in  std_logic;
    data_i  : in  unsigned(7 downto 0);
    data_o  : out unsigned(7 downto 0)
  );
end entity top;

architecture rtl of top is
  signal data_reg : unsigned(7 downto 0) := (others => '0');
begin
  p_reg : process (clk_i) is
  begin
    if rising_edge(clk_i) then
      if rst_n_i = '0' then
        data_reg <= (others => '0');
      elsif en_i = '1' then
        data_reg <= data_i;
      end if;
    end if;
  end process p_reg;

  data_o <= data_reg;
end architecture rtl;
`,l=`library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity tb_top is
end entity tb_top;

architecture sim of tb_top is
  constant CLK_PERIOD : time := 10 ns;

  signal clk_i   : std_logic := '0';
  signal rst_n_i : std_logic := '0';
  signal en_i    : std_logic := '0';
  signal data_i  : unsigned(7 downto 0) := (others => '0');
  signal data_o  : unsigned(7 downto 0);
begin
  clk_i <= not clk_i after CLK_PERIOD / 2;

  dut : entity work.top
    port map (
      clk_i   => clk_i,
      rst_n_i => rst_n_i,
      en_i    => en_i,
      data_i  => data_i,
      data_o  => data_o
    );

  p_stim : process is
  begin
    rst_n_i <= '0';
    wait for 2 * CLK_PERIOD;
    rst_n_i <= '1';
    en_i    <= '1';
    data_i  <= x"A5";
    wait for CLK_PERIOD;
    assert data_o = x"A5"
      report "Expected data_o = 0xA5"
      severity failure;
    report "tb_top passed" severity note;
    wait;
  end process p_stim;
end architecture sim;
`):i==="systemverilog"?(r=`module top (
  input  logic       clk,
  input  logic       rst_n,
  input  logic       en,
  input  logic [7:0] data_i,
  output logic [7:0] data_o
);
  always_ff @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin
      data_o <= 8'h00;
    end else if (en) begin
      data_o <= data_i;
    end
  end
endmodule
`,l=`\`timescale 1ns/1ps

module tb_top;
  logic       clk = 1'b0;
  logic       rst_n = 1'b0;
  logic       en = 1'b0;
  logic [7:0] data_i = 8'h00;
  logic [7:0] data_o;

  always #5 clk = ~clk;

  top dut (
    .clk    (clk),
    .rst_n  (rst_n),
    .en     (en),
    .data_i (data_i),
    .data_o (data_o)
  );

  initial begin
    rst_n = 1'b0;
    repeat (2) @(posedge clk);
    rst_n  = 1'b1;
    en     = 1'b1;
    data_i = 8'hA5;
    @(posedge clk);
    #1;
    if (data_o !== 8'hA5) begin
      $fatal(1, "Expected data_o=0xA5, got 0x%02h", data_o);
    end
    $display("tb_top PASSED");
    $finish;
  end
endmodule
`):(r=`module top (
  input  wire       clk,
  input  wire       rst_n,
  input  wire       en,
  input  wire [7:0] data_i,
  output reg  [7:0] data_o
);
  always @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin
      data_o <= 8'h00;
    end else if (en) begin
      data_o <= data_i;
    end
  end
endmodule
`,l=`\`timescale 1ns/1ps

module tb_top;
  reg        clk = 1'b0;
  reg        rst_n = 1'b0;
  reg        en = 1'b0;
  reg  [7:0] data_i = 8'h00;
  wire [7:0] data_o;

  always #5 clk = ~clk;

  top dut (
    .clk    (clk),
    .rst_n  (rst_n),
    .en     (en),
    .data_i (data_i),
    .data_o (data_o)
  );

  initial begin
    rst_n = 1'b0;
    #20;
    rst_n  = 1'b1;
    en     = 1'b1;
    data_i = 8'hA5;
    #10;
    if (data_o !== 8'hA5) begin
      $display("FAIL: expected 0xA5, got 0x%02h", data_o);
      $finish;
    end
    $display("tb_top PASSED");
    $finish;
  end
endmodule
`);const a=i==="vhdl"?`{
  "head": {
    "text": "top stimulus",
    "tick": 0
  },
  "config": {
    "hscale": 1,
    "clkPeriodNs": 10
  },
  "signal": [
    { "name": "clk_i",   "wave": "p..............." },
    { "name": "rst_n_i", "wave": "0.1............." },
    { "name": "en_i",    "wave": "0.1...0.1......." },
    { "name": "data_i",  "wave": "0.=.=.=.=.......", "data": ["0xA5", "0x3C", "0x5A", "0xFF"] }
  ]
}
`:`{
  "head": {
    "text": "top stimulus",
    "tick": 0
  },
  "config": {
    "hscale": 1,
    "clkPeriodNs": 10
  },
  "signal": [
    { "name": "clk",    "wave": "p..............." },
    { "name": "rst_n",  "wave": "0.1............." },
    { "name": "en",     "wave": "0.1...0.1......." },
    { "name": "data_i", "wave": "0.=.=.=.=.......", "data": ["0xA5", "0x3C", "0x5A", "0xFF"] }
  ]
}
`,c=[{id:n,name:`top.${e}`,category:"sources",lang:i,content:r,savedContent:r},{id:s,name:`tb_top.${e}`,category:"tests",lang:i,content:l,savedContent:l},{id:"tst_stimulus_json",name:"stimulus.json",category:"tests",lang:"json",content:a,savedContent:a}];return{id:t,name:o.trim()||"Untitled Project",defaultLang:i,files:c,activeFileId:n,dirty:!1}}const Ne=`library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity mac_stage is
  generic (
    G_WIDTH : positive := 24;
    G_FRAC  : positive := 16
  );
  port (
    clk_i   : in  std_logic;
    rst_n_i : in  std_logic;
    valid_i : in  std_logic;
    a_i     : in  signed(G_WIDTH - 1 downto 0);
    x_i     : in  signed(G_WIDTH - 1 downto 0);
    b_i     : in  signed(G_WIDTH - 1 downto 0);
    y_o     : out signed(G_WIDTH - 1 downto 0);
    valid_o : out std_logic
  );
end entity mac_stage;

architecture rtl of mac_stage is
  signal prod_r : signed(2 * G_WIDTH - 1 downto 0) := (others => '0');
  signal b_d1_r : signed(G_WIDTH - 1 downto 0)     := (others => '0');
  signal vld_d1 : std_logic                        := '0';
begin
  p_pipe : process (clk_i) is
    variable scaled_v : signed(G_WIDTH - 1 downto 0);
  begin
    if rising_edge(clk_i) then
      if rst_n_i = '0' then
        prod_r  <= (others => '0');
        b_d1_r  <= (others => '0');
        y_o     <= (others => '0');
        vld_d1  <= '0';
        valid_o <= '0';
      else
        -- Stage 1: fixed-point multiply and align bias
        prod_r  <= a_i * x_i;
        b_d1_r  <= b_i;
        vld_d1  <= valid_i;

        -- Stage 2: Q16 truncation and accumulate
        scaled_v := prod_r(G_FRAC + G_WIDTH - 1 downto G_FRAC);
        y_o      <= scaled_v + b_d1_r;
        valid_o  <= vld_d1;
      end if;
    end if;
  end process p_pipe;
end architecture rtl;
`,Ie=`library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

library vunit_lib;
context vunit_lib.vunit_context;

entity tb_mac_stage is
  generic (
    runner_cfg : string
  );
end entity tb_mac_stage;

architecture sim of tb_mac_stage is
  constant CLK_PERIOD : time := 10 ns;

  signal clk_i   : std_logic := '0';
  signal rst_n_i : std_logic := '0';
  signal valid_i : std_logic := '0';
  signal a_i     : signed(7 downto 0) := (others => '0');
  signal x_i     : signed(7 downto 0) := (others => '0');
  signal b_i     : signed(15 downto 0) := (others => '0');
  signal y_o     : signed(15 downto 0);
  signal valid_o : std_logic;
begin
  clk_i <= not clk_i after CLK_PERIOD / 2;

  dut : entity work.mac_stage
    port map (
      clk_i   => clk_i,
      rst_n_i => rst_n_i,
      valid_i => valid_i,
      a_i     => a_i,
      x_i     => x_i,
      b_i     => b_i,
      y_o     => y_o,
      valid_o => valid_o
    );

  p_main : process is
    procedure apply_reset is
    begin
      rst_n_i <= '0';
      valid_i <= '0';
      a_i     <= (others => '0');
      x_i     <= (others => '0');
      b_i     <= (others => '0');
      wait until rising_edge(clk_i);
      wait until rising_edge(clk_i);
      rst_n_i <= '1';
      wait until rising_edge(clk_i);
    end procedure apply_reset;
  begin
    test_runner_setup(runner, runner_cfg);

    while test_suite loop
      if run("test_reset_clears_outputs") then
        apply_reset;
        check_equal(valid_o, '0', "valid_o must be 0 after reset");
        check_equal(to_integer(y_o), 0, "y_o must be 0 after reset");

      elsif run("test_basic_mac_latency") then
        apply_reset;
        valid_i <= '1';
        a_i     <= to_signed(7, 8);
        x_i     <= to_signed(-4, 8);
        b_i     <= to_signed(100, 16);
        wait until rising_edge(clk_i);

        valid_i <= '0';
        wait until rising_edge(clk_i);
        wait for 1 ns;

        check_equal(valid_o, '1', "valid_o should assert after 2-cycle latency");
        check_equal(to_integer(y_o), 72, "7 * (-4) + 100 = 72");
      end if;
    end loop;

    test_runner_cleanup(runner);
  end process p_main;
end architecture sim;
`,Re=`from pathlib import Path
from vunit import VUnit

ROOT = Path(__file__).resolve().parent.parent

vu = VUnit.from_argv(compile_builtins=False)
vu.add_vhdl_builtins()

lib = vu.add_library("lib")
lib.add_source_files(ROOT / "sources" / "*.vhd")
lib.add_source_files(ROOT / "tests" / "tb_*.vhd")

vu.main()
`,Fe=`import random
from pathlib import Path

import cocotb
from cocotb.clock import Clock
from cocotb.triggers import RisingEdge
from cocotb_tools.runner import get_runner


def to_signed16(val: int) -> int:
    val &= 0xFFFF
    return val - 0x10000 if val & 0x8000 else val


@cocotb.test()
async def test_mac_stage_randomized(dut):
    """Randomized golden-model verification for 2-stage pipelined MAC."""
    cocotb.start_soon(Clock(dut.clk_i, 10, unit="ns").start())

    dut.rst_n_i.value = 0
    dut.valid_i.value = 0
    dut.a_i.value = 0
    dut.x_i.value = 0
    dut.b_i.value = 0

    for _ in range(3):
        await RisingEdge(dut.clk_i)

    dut.rst_n_i.value = 1
    rng = random.Random(42)

    # Track 2-cycle pipeline queue: (expected_valid, expected_y)
    pipe = [(0, 0), (0, 0)]

    for _ in range(40):
        valid = rng.randint(0, 1)
        a = rng.randint(-128, 127)
        x = rng.randint(-128, 127)
        b = rng.randint(-1000, 1000)

        dut.valid_i.value = valid
        dut.a_i.value = a
        dut.x_i.value = x
        dut.b_i.value = b

        await RisingEdge(dut.clk_i)

        exp_valid, exp_y = pipe.pop(0)
        pipe.append((valid, to_signed16(a * x + b)))

        got_valid = int(dut.valid_o.value)
        got_y = dut.y_o.value.to_signed()

        assert got_valid == exp_valid, f"valid_o mismatch: got {got_valid}, expected {exp_valid}"
        if exp_valid:
            assert got_y == exp_y, f"y_o mismatch: got {got_y}, expected {exp_y}"


def test_runner():
    root = Path(__file__).resolve().parent.parent
    runner = get_runner("nvc")
    runner.build(
        vhdl_sources=[root / "sources" / "mac_stage.vhd"],
        hdl_toplevel="mac_stage",
        always=True,
    )
    runner.test(
        hdl_toplevel="mac_stage",
        test_module="test_mac_stage",
    )
`,je="# mac_stage (2-Stage Pipelined MAC)\n\nSigned 8x8 + 16-bit multiply-accumulate pipeline stage written in VHDL-2008.\n\n## Architecture\n\n- **Stage 1**: Computes `prod_s1 <= a_i * x_i` and aligns `b_i` and `valid_i`.\n- **Stage 2**: Accumulates `acc_s2 <= prod_s1 + bias_s1` and registers `valid_o`.\n- **Latency**: 2 rising clock edges from `valid_i` to `valid_o`. Synchronous active-low reset (`rst_n_i`).\n\n## Ports\n\n- `clk_i` (in, `std_logic`): System clock.\n- `rst_n_i` (in, `std_logic`): Synchronous active-low reset.\n- `valid_i` (in, `std_logic`): Input strobe.\n- `a_i`, `x_i` (in, `signed(7 downto 0)`): Multiplicands.\n- `b_i` (in, `signed(15 downto 0)`): Bias input.\n- `y_o` (out, `signed(15 downto 0)`): Registered MAC result.\n- `valid_o` (out, `std_logic`): Output valid strobe.\n\n## Local Verification (Exported ZIP)\n\nUse **Export ZIP** to download the project with its `Makefile` and `requirements.txt`, then run:\n\n```bash\nmake venv\nmake test-vunit\nmake test-cocotb\nmake synth\n```\n",Ve=`module sync_counter (
  input  logic       clk,
  input  logic       rst_n,
  input  logic       en,
  output logic [7:0] count,
  output logic       overflow
);
  always_ff @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin
      count    <= 8'h00;
      overflow <= 1'b0;
    end else if (en) begin
      if (count == 8'hFF) begin
        count    <= 8'h00;
        overflow <= 1'b1;
      end else begin
        count    <= count + 8'd1;
        overflow <= 1'b0;
      end
    end else begin
      overflow <= 1'b0;
    end
  end
endmodule
`,Oe=`\`timescale 1ns/1ps

module tb_sync_counter;
  logic       clk = 1'b0;
  logic       rst_n = 1'b0;
  logic       en = 1'b0;
  logic [7:0] count;
  logic       overflow;

  always #5 clk = ~clk;

  sync_counter dut (
    .clk      (clk),
    .rst_n    (rst_n),
    .en       (en),
    .count    (count),
    .overflow (overflow)
  );

  initial begin
    // Hold reset
    rst_n = 1'b0;
    en    = 1'b0;
    repeat (2) @(posedge clk);
    #1;
    if (count !== 8'h00 || overflow !== 1'b0) begin
      $fatal(1, "Reset failed: count=%0d overflow=%0b", count, overflow);
    end

    // Enable and count through full wrap-around
    rst_n = 1'b1;
    en    = 1'b1;
    repeat (256) @(posedge clk);
    #1;
    if (count !== 8'h00 || overflow !== 1'b1) begin
      $fatal(1, "Wrap-around failed: count=%0d overflow=%0b", count, overflow);
    end

    $display("tb_sync_counter PASSED");
    $finish;
  end
endmodule
`,We="# sync_counter (8-Bit Synchronous Counter)\n\n8-bit up-counter in SystemVerilog with asynchronous active-low reset, count enable, and single-cycle wrap-around pulse.\n\n## Architecture\n\n- Increments `count` on each rising edge of `clk` while `en` is high.\n- Wraps from `8'hFF` back to `8'h00` and asserts `overflow` for one cycle.\n- Clears `overflow` whenever `en` is low or `count` does not wrap.\n\n## Ports\n\n- `clk` (in, `logic`): System clock.\n- `rst_n` (in, `logic`): Asynchronous active-low reset.\n- `en` (in, `logic`): Count enable.\n- `count` (out, `logic [7:0]`): Current counter value.\n- `overflow` (out, `logic`): Single-cycle wrap-around indicator.\n\n## Local Verification (Exported ZIP)\n\nUse **Export ZIP** to download the project with its `Makefile`, then run:\n\n```bash\nmake test\nmake synth\nmake clean\n```\n",He=`module traffic_fsm (
  input  wire       clk,
  input  wire       req,
  input  wire       rst_n,
  output reg  [1:0] state,
  output reg        grant,
  output reg        busy
);
  localparam [1:0] S_IDLE   = 2'd0;
  localparam [1:0] S_GRANT  = 2'd1;
  localparam [1:0] S_ACTIVE = 2'd2;

  reg [1:0] next_state;

  always @(posedge clk or negedge rst_n) begin
    if (!rst_n)
      state <= S_IDLE;
    else
      state <= next_state;
  end

  always @(*) begin
    next_state = state;
    grant      = 1'b0;
    busy       = 1'b0;

    case (state)
      S_IDLE: begin
        if (req)
          next_state = S_GRANT;
      end
      S_GRANT: begin
        grant      = 1'b1;
        busy       = 1'b1;
        next_state = S_ACTIVE;
      end
      S_ACTIVE: begin
        busy = 1'b1;
        if (!req)
          next_state = S_IDLE;
      end
      default: next_state = S_IDLE;
    endcase
  end
endmodule
`,ze=`\`timescale 1ns/1ps

module tb_traffic_fsm;
  reg        clk = 1'b0;
  reg        rst_n = 1'b0;
  reg        req = 1'b0;
  wire [1:0] state;
  wire       grant;
  wire       busy;

  always #5 clk = ~clk;

  traffic_fsm dut (
    .clk   (clk),
    .rst_n (rst_n),
    .req   (req),
    .state (state),
    .grant (grant),
    .busy  (busy)
  );

  initial begin
    rst_n = 1'b0;
    req   = 1'b0;
    #20;
    rst_n = 1'b1;

    // Trigger IDLE -> GRANT -> ACTIVE -> IDLE
    req = 1'b1;
    @(posedge clk);
    #1;
    if (state !== 2'd1 || grant !== 1'b1 || busy !== 1'b1) begin
      $display("FAIL: expected S_GRANT");
      $finish;
    end

    @(posedge clk);
    #1;
    if (state !== 2'd2 || grant !== 1'b0 || busy !== 1'b1) begin
      $display("FAIL: expected S_ACTIVE");
      $finish;
    end

    req = 1'b0;
    @(posedge clk);
    #1;
    if (state !== 2'd0 || busy !== 1'b0) begin
      $display("FAIL: expected S_IDLE");
      $finish;
    end

    $display("tb_traffic_fsm PASSED");
    $finish;
  end
endmodule
`,Ge="# traffic_fsm (3-State Moore FSM)\n\nClassic two-process Moore finite state machine in Verilog-2001 implementing a request/grant arbiter handshake.\n\n## Architecture\n\n- **S_IDLE (0)**: Waits for `req`; transitions to `S_GRANT` when `req` is asserted.\n- **S_GRANT (1)**: Asserts `grant` and `busy` for one cycle, then transitions to `S_ACTIVE`.\n- **S_ACTIVE (2)**: Holds `busy` high until `req` deasserts, then returns to `S_IDLE`.\n\n## Ports\n\n- `clk` (in, `wire`): System clock.\n- `rst_n` (in, `wire`): Asynchronous active-low reset.\n- `req` (in, `wire`): Request input.\n- `state` (out, `reg [1:0]`): Current encoded FSM state.\n- `grant` (out, `reg`): Single-cycle grant pulse.\n- `busy` (out, `reg`): High during `S_GRANT` and `S_ACTIVE`.\n\n## Local Verification (Exported ZIP)\n\nUse **Export ZIP** to download the project with its `Makefile`, then run:\n\n```bash\nmake test\nmake synth\nmake clean\n```\n",Ue=`{
  "head": {
    "text": "mac_stage Q16 stimulus",
    "tick": 0
  },
  "config": {
    "hscale": 1,
    "clkPeriodNs": 10
  },
  "signal": [
    { "name": "clk_i",   "wave": "p..............." },
    { "name": "rst_n_i", "wave": "0.1............." },
    { "name": "valid_i", "wave": "0.1....01......." },
    {
      "name": "a_i",
      "wave": "0.========......",
      "data": ["0.5", "0.75", "1.0", "0.5", "-0.5", "-0.75", "-0.25", "0.25"]
    },
    {
      "name": "x_i",
      "wave": "0.========......",
      "data": ["1.0", "0.5", "0.75", "-0.5", "1.0", "0.5", "-1.0", "0.75"]
    },
    {
      "name": "b_i",
      "wave": "0.=.=.=.=.......",
      "data": ["0.25", "0.125", "-0.25", "0.5"]
    }
  ]
}
`,Ye=`{
  "head": {
    "text": "sync_counter stimulus",
    "tick": 0
  },
  "config": {
    "hscale": 1,
    "clkPeriodNs": 10
  },
  "signal": [
    { "name": "clk",   "wave": "p..............." },
    { "name": "rst_n", "wave": "0.1............." },
    { "name": "en",    "wave": "0.1....0..1....." }
  ]
}
`,qe=`{
  "head": {
    "text": "traffic_fsm arbiter stimulus",
    "tick": 0
  },
  "config": {
    "hscale": 1,
    "clkPeriodNs": 10
  },
  "signal": [
    { "name": "clk",   "wave": "p..............." },
    { "name": "rst_n", "wave": "0.1............." },
    { "name": "req",   "wave": "0.1.0..1..0....." }
  ]
}
`,xe=[{id:"mac_stage",label:"2-Stage Pipelined MAC (VHDL)",defaultLang:"vhdl",create:()=>({id:ne("mac_stage"),templateId:"mac_stage",name:"mac_stage",defaultLang:"vhdl",activeFileId:"mac_src_vhdl",dirty:!1,files:[{id:"mac_src_vhdl",name:"mac_stage.vhd",category:"sources",lang:"vhdl",content:Ne,savedContent:Ne},{id:"mac_tb_vhdl",name:"tb_mac_stage.vhd",category:"tests",lang:"vhdl",content:Ie,savedContent:Ie},{id:"mac_vunit_run",name:"run.py",category:"tests",lang:"python",content:Re,savedContent:Re},{id:"mac_cocotb_test",name:"test_mac_stage.py",category:"tests",lang:"python",content:Fe,savedContent:Fe},{id:"mac_stimulus_json",name:"stimulus.json",category:"tests",lang:"json",content:Ue,savedContent:Ue},{id:"mac_readme_md",name:"README.md",category:"docs",lang:"markdown",content:je,savedContent:je}]})},{id:"counter",label:"8-Bit Sync Counter (SystemVerilog)",defaultLang:"systemverilog",create:()=>({id:ne("counter"),templateId:"counter",name:"sync_counter",defaultLang:"systemverilog",activeFileId:"cnt_src_sv",dirty:!1,files:[{id:"cnt_src_sv",name:"sync_counter.sv",category:"sources",lang:"systemverilog",content:Ve,savedContent:Ve},{id:"cnt_tb_sv",name:"tb_sync_counter.sv",category:"tests",lang:"systemverilog",content:Oe,savedContent:Oe},{id:"cnt_stimulus_json",name:"stimulus.json",category:"tests",lang:"json",content:Ye,savedContent:Ye},{id:"cnt_readme_md",name:"README.md",category:"docs",lang:"markdown",content:We,savedContent:We}]})},{id:"traffic_fsm",label:"3-State Moore FSM (Verilog)",defaultLang:"verilog",create:()=>({id:ne("traffic_fsm"),templateId:"traffic_fsm",name:"traffic_fsm",defaultLang:"verilog",activeFileId:"fsm_src_v",dirty:!1,files:[{id:"fsm_src_v",name:"traffic_fsm.v",category:"sources",lang:"verilog",content:He,savedContent:He},{id:"fsm_tb_v",name:"tb_traffic_fsm.v",category:"tests",lang:"verilog",content:ze,savedContent:ze},{id:"fsm_stimulus_json",name:"stimulus.json",category:"tests",lang:"json",content:qe,savedContent:qe},{id:"fsm_readme_md",name:"README.md",category:"docs",lang:"markdown",content:Ge,savedContent:Ge}]})}];function Xe(o){return xe.find(i=>i.id===o)}function Et(o){const i=Math.max(1,Math.min(256,Math.trunc(o)));return(1n<<BigInt(i))-1n}function xt(o,i){const e=Math.max(1,Math.min(256,Math.trunc(i))),t=(1n<<BigInt(e))-1n,n=o&t,s=1n<<BigInt(e-1);return n>=s?n-(1n<<BigInt(e)):n}function V(o,i,e){const t=Math.max(1,Math.min(256,Math.trunc(i)));return{val:o&Et(t),width:t,signed:e}}function ut(o,i){return i?o.toLowerCase():o}function ae(o,i){const e=o.replace(/_/g,"").toLowerCase();if(!e)return 0n;let t=0n;const n=BigInt(i);for(let s=0;s<e.length;s++){const r=e[s];if(r==="x"||r==="z"||r==="?"){t=t*n;continue}const l=parseInt(r,i);Number.isNaN(l)||(t=t*n+BigInt(l))}return t}function cs(o,i){const e=ut(i,o.ci);return o.locals.get(e)??o.signals.get(e)??o.consts.get(e)}function nt(o,i,e=32){var t,n;switch(o.k){case"lit":return V(o.val,o.width,o.signed);case"fill":return V(o.bit===1?Et(e):0n,e,!1);case"id":{const s=cs(i,o.name);return s?{...s}:V(0n,32,!1)}case"attr":{if(o.attr.toLowerCase()==="event"){const r=i.edge.edge!=="none"&&ut(o.target,i.ci)===ut(i.edge.clk,i.ci);return V(r?1n:0n,1,!1)}return V(0n,1,!1)}case"index":{const s=nt(o.target,i,e),r=Number(xt(nt(o.idx,i,32).val,32));return r<0||r>=s.width?V(0n,1,!1):V(s.val>>BigInt(r)&1n,1,!1)}case"slice":{const s=nt(o.target,i,e),r=Number(xt(nt(o.hi,i,32).val,32)),l=Number(xt(nt(o.lo,i,32).val,32)),a=Math.max(r,l),c=Math.max(0,Math.min(r,l)),d=Math.max(1,a-c+1);return V(s.val>>BigInt(c)&Et(d),d,s.signed)}case"call":{const s=o.name.toLowerCase();if(s==="rising_edge"){const r=((t=o.args[0])==null?void 0:t.k)==="id"?o.args[0].name:"",l=i.edge.edge==="rising"&&(!r||ut(r,i.ci)===ut(i.edge.clk,i.ci));return V(l?1n:0n,1,!1)}if(s==="falling_edge"){const r=((n=o.args[0])==null?void 0:n.k)==="id"?o.args[0].name:"",l=i.edge.edge==="falling"&&(!r||ut(r,i.ci)===ut(i.edge.clk,i.ci));return V(l?1n:0n,1,!1)}if(s==="to_signed"&&o.args.length>=2){const r=nt(o.args[0],i,64),l=Math.max(1,Number(nt(o.args[1],i,32).val)),a=r.signed?xt(r.val,r.width):r.val;return V(a,l,!0)}if(s==="to_unsigned"&&o.args.length>=2){const r=nt(o.args[0],i,64),l=Math.max(1,Number(nt(o.args[1],i,32).val));return V(r.val,l,!1)}if(s==="resize"&&o.args.length>=2){const r=nt(o.args[0],i,64),l=Math.max(1,Number(nt(o.args[1],i,32).val)),a=r.signed?xt(r.val,r.width):r.val;return V(a,l,r.signed)}if(s==="to_integer"&&o.args.length>=1){const r=nt(o.args[0],i,64),l=r.signed?xt(r.val,r.width):r.val;return V(l,64,r.signed)}if(s==="signed"&&o.args.length>=1){const r=nt(o.args[0],i,e);return V(r.val,r.width,!0)}if((s==="unsigned"||s==="std_logic_vector")&&o.args.length>=1){const r=nt(o.args[0],i,e);return V(r.val,r.width,!1)}if(s==="shift_left"&&o.args.length>=2){const r=nt(o.args[0],i,e),l=BigInt(Math.max(0,Math.min(256,Number(nt(o.args[1],i,32).val))));return V(r.val<<l,r.width,r.signed)}if(s==="shift_right"&&o.args.length>=2){const r=nt(o.args[0],i,e),l=BigInt(Math.max(0,Math.min(256,Number(nt(o.args[1],i,32).val)))),a=r.signed?xt(r.val,r.width):r.val;return V(a>>l,r.width,r.signed)}return V(0n,e,!1)}case"un":{const s=nt(o.arg,i,e);switch(o.op){case"+":return s;case"-":{const r=s.signed?xt(s.val,s.width):s.val;return V(-r,s.width,!0)}case"~":case"not":return V(~s.val&Et(s.width),s.width,s.signed);case"!":return V(s.val===0n?1n:0n,1,!1);case"&":return V(s.val===Et(s.width)?1n:0n,1,!1);case"|":return V(s.val!==0n?1n:0n,1,!1);case"^":{let r=0n,l=s.val;for(;l>0n;)r^=l&1n,l>>=1n;return V(r,1,!1)}default:return s}}case"concat":{let s=0n,r=0;for(const l of o.items){const a=nt(l,i,e);s=s<<BigInt(a.width)|a.val&Et(a.width),r+=a.width}return V(s,Math.max(1,r),!1)}case"rep":{const s=Math.max(0,Math.min(256,Number(nt(o.count,i,32).val))),r=nt(o.item,i,1);let l=0n;const a=BigInt(r.width),c=r.val&Et(r.width);for(let d=0;d<s;d++)l=l<<a|c;return V(l,Math.max(1,s*r.width),!1)}case"tern":return nt(o.cond,i,1).val!==0n?nt(o.thenExpr,i,e):nt(o.elseExpr,i,e);case"bin":{const s=o.op;if(s==="&&"){if(nt(o.left,i,1).val===0n)return V(0n,1,!1);const g=nt(o.right,i,1);return V(g.val!==0n?1n:0n,1,!1)}if(s==="||"){if(nt(o.left,i,1).val!==0n)return V(1n,1,!1);const g=nt(o.right,i,1);return V(g.val!==0n?1n:0n,1,!1)}const r=nt(o.left,i,e),l=nt(o.right,i,r.width);if(s==="concat_vhdl"){const u=r.width+l.width;return V(r.val<<BigInt(l.width)|l.val,u,!1)}const a=r.signed&&l.signed,c=a?xt(r.val,r.width):r.val,d=a?xt(l.val,l.width):l.val,h=Math.max(r.width,l.width);switch(s){case"+":return V(c+d,Math.max(h,e),a);case"-":return V(c-d,Math.max(h,e),a);case"*":return V(c*d,Math.min(256,r.width+l.width),a);case"/":return V(d===0n?0n:c/d,h,a);case"%":case"rem":return V(d===0n?0n:c%d,h,a);case"mod":{if(d===0n)return V(0n,h,a);const u=(c%d+d)%d;return V(u,h,a)}case"<<":case"<<<":case"sll":case"sla":{const u=BigInt(Math.max(0,Math.min(256,Number(l.val))));return V(r.val<<u,r.width,r.signed)}case">>":case"srl":{const u=BigInt(Math.max(0,Math.min(256,Number(l.val))));return V(r.val>>u,r.width,!1)}case">>>":case"sra":{const u=BigInt(Math.max(0,Math.min(256,Number(l.val))));return V(c>>u,r.width,r.signed)}case"&":case"and":return V(r.val&l.val,h,a);case"|":case"or":return V(r.val|l.val,h,a);case"^":case"xor":return V(r.val^l.val,h,a);case"nand":return V(~(r.val&l.val),h,a);case"nor":return V(~(r.val|l.val),h,a);case"xnor":return V(~(r.val^l.val),h,a);case"==":case"===":case"=":return V(c===d?1n:0n,1,!1);case"!=":case"!==":case"/=":return V(c!==d?1n:0n,1,!1);case"<":return V(c<d?1n:0n,1,!1);case"<=":return V(c<=d?1n:0n,1,!1);case">":return V(c>d?1n:0n,1,!1);case">=":return V(c>=d?1n:0n,1,!1);default:return V(0n,h,!1)}}}}function dn(o,i,e,t,n){const s=o.get(i);if(!s)return!1;let r;if(t!==void 0&&n!==void 0){const l=Math.max(t,n),a=Math.max(0,Math.min(t,n)),c=Math.max(1,l-a+1),d=Et(c)<<BigInt(a),h=(e&Et(c))<<BigInt(a);r=(s.val&~d|h)&Et(s.width)}else r=e&Et(s.width);return r!==s.val?(s.val=r,!0):!1}function Nt(o,i,e){for(const t of o)switch(t.k){case"noop":break;case"assign":{const n=ut(t.target.name,i.ci),s=i.locals.get(n)??i.signals.get(n);let r,l,a=(s==null?void 0:s.width)??32;if(t.target.idx){const h=Number(xt(nt(t.target.idx,i,32).val,32));r=h,l=h,a=1}else t.target.hi&&t.target.lo&&(r=Number(xt(nt(t.target.hi,i,32).val,32)),l=Number(xt(nt(t.target.lo,i,32).val,32)),a=Math.abs(r-l)+1);const c=nt(t.expr,i,a),d=c.signed&&c.width<a?xt(c.val,c.width):c.val;if(t.nonBlocking&&e&&!i.locals.has(n))e.push({target:t.target,val:d,hi:r,lo:l});else{const h=i.locals.has(n)?i.locals:i.signals;dn(h,n,d,r,l)}break}case"if":{nt(t.cond,i,1).val!==0n?Nt(t.thenBody,i,e):t.elseBody.length>0&&Nt(t.elseBody,i,e);break}case"case":{const n=nt(t.expr,i,32);let s=!1;for(const r of t.branches){for(const l of r.matches){const a=nt(l,i,n.width);if((n.val&Et(n.width))===(a.val&Et(n.width))){Nt(r.body,i,e),s=!0;break}}if(s)break}!s&&t.defaultBody.length>0&&Nt(t.defaultBody,i,e);break}}}function ds(o){const i=[],e=o.length;let t=0;for(;t<e;){const n=o[t];if(n<=" "){t++;continue}if(n==="-"&&o[t+1]==="-"){for(;t<e&&o[t]!==`
`;)t++;continue}if((n==="x"||n==="X"||n==="b"||n==="B"||n==="o"||n==="O")&&o[t+1]==='"'){const r=n.toLowerCase();t+=2;let l="";for(;t<e&&o[t]!=='"';)l+=o[t++];t<e&&t++,i.push({k:"str",v:`${r}:${l}`,lo:`${r}:${l.toLowerCase()}`});continue}if(n==='"'){t++;let r="";for(;t<e&&o[t]!=='"';)o[t]==='"'&&o[t+1]==='"'?(r+='"',t+=2):r+=o[t++];t<e&&t++,i.push({k:"str",v:`b:${r}`,lo:`b:${r.toLowerCase()}`});continue}if(n==="'"){if(t+2<e&&o[t+2]==="'"){const r=o[t+1];i.push({k:"char",v:r,lo:r.toLowerCase()}),t+=3}else i.push({k:"sym",v:"'",lo:"'"}),t++;continue}if(n>="0"&&n<="9"){let r="";for(;t<e&&/[0-9_]/.test(o[t]);)r+=o[t++];i.push({k:"num",v:r,lo:r});continue}if(/[A-Za-z_]/.test(n)){let r="";for(;t<e&&/[A-Za-z0-9_]/.test(o[t]);)r+=o[t++];i.push({k:"id",v:r,lo:r.toLowerCase()});continue}const s=o.slice(t,t+2);if(s==="<="||s===":="||s==="=>"||s==="/="||s===">="||s==="**"){i.push({k:"sym",v:s,lo:s}),t+=2;continue}i.push({k:"sym",v:n,lo:n}),t++}return i}class hs{constructor(i){f(this,"pos",0);this.toks=i}eof(){return this.pos>=this.toks.length}peek(i=0){return this.toks[this.pos+i]}next(){return this.toks[this.pos++]}matchLo(i){var e;return((e=this.peek())==null?void 0:e.lo)===i?(this.pos++,!0):!1}matchExact(i){var e;return((e=this.peek())==null?void 0:e.v)===i?(this.pos++,!0):!1}}function Wt(o,i,e){const t=new Map;for(const[r,l]of i.entries())t.set(ut(r,e),V(BigInt(Math.trunc(l)),64,!0));const s=nt(o,{ci:e,signals:new Map,locals:new Map,consts:t,edge:{edge:"none",clk:""}},64);return Number(xt(s.val,s.width))}function gs(o,i){var C,R,Y,G,I,T,L,$,q,X,J;const e=ds(o),t=new hs(e),n=[],s=[],r=[],l=new Map(i),a=()=>c(),c=()=>{var B;let M=d();for(;!t.eof();){const _=(B=t.peek())==null?void 0:B.lo;if(_==="and"||_==="or"||_==="xor"||_==="nand"||_==="nor"||_==="xnor")t.next(),M={k:"bin",op:_,left:M,right:d()};else break}return M},d=()=>{var _;let M=h();const B=(_=t.peek())==null?void 0:_.v;return B==="="||B==="/="||B==="<"||B==="<="||B===">"||B===">="?(t.next(),{k:"bin",op:B,left:M,right:h()}):M},h=()=>{var B;let M=u();for(;!t.eof();){const _=(B=t.peek())==null?void 0:B.lo;if(_==="sll"||_==="srl"||_==="sla"||_==="sra")t.next(),M={k:"bin",op:_,left:M,right:u()};else break}return M},u=()=>{var B;let M=g();for(;!t.eof();){const _=(B=t.peek())==null?void 0:B.v;if(_==="+"||_==="-")t.next(),M={k:"bin",op:_,left:M,right:g()};else if(_==="&")t.next(),M={k:"bin",op:"concat_vhdl",left:M,right:g()};else break}return M},g=()=>{var B;let M=v();for(;!t.eof();){const _=(B=t.peek())==null?void 0:B.lo;if(_==="*"||_==="/"||_==="mod"||_==="rem")t.next(),M={k:"bin",op:_,left:M,right:v()};else break}return M},v=()=>{var B;const M=(B=t.peek())==null?void 0:B.lo;return M==="+"||M==="-"||M==="not"?(t.next(),{k:"un",op:M,arg:v()}):m()},m=()=>{var B,_,D,N,z,K,st;const M=t.peek();if(!M)return{k:"lit",val:0n,width:1,signed:!1};if(M.k==="num")return t.next(),{k:"lit",val:ae(M.v,10),width:64,signed:!0};if(M.k==="char")return t.next(),{k:"lit",val:M.v==="1"?1n:0n,width:1,signed:!1};if(M.k==="str"){t.next();const Z=M.v[0],A=M.v.slice(2).replace(/_/g,""),Q=Z==="x"?16:Z==="o"?8:2,tt=Z==="x"?4:Z==="o"?3:1,H=Math.max(1,A.length*tt);return{k:"lit",val:ae(A,Q),width:H,signed:!1}}if(M.v==="("){if(t.next(),((B=t.peek())==null?void 0:B.lo)==="others"&&((_=t.peek(1))==null?void 0:_.v)==="=>"){t.next(),t.next();const A=a();return t.matchExact(")"),{k:"fill",bit:A.k==="lit"&&A.val!==0n?1:0}}const Z=a();return t.matchExact(")"),Z}if(M.k==="id"){t.next();const Z=M.v;if(((D=t.peek())==null?void 0:D.v)==="'"&&((N=t.peek(1))==null?void 0:N.k)==="id"){t.next();const A=t.next().v;return{k:"attr",target:Z,attr:A}}if(((z=t.peek())==null?void 0:z.v)==="("){t.next();const A=a();if(((K=t.peek())==null?void 0:K.lo)==="downto"||((st=t.peek())==null?void 0:st.lo)==="to"){t.next();const H=a();return t.matchExact(")"),{k:"slice",target:{k:"id",name:Z},hi:A,lo:H}}const Q=[A];for(;t.matchExact(",");)Q.push(a());t.matchExact(")");const tt=Z.toLowerCase();return tt==="rising_edge"||tt==="falling_edge"||tt==="to_signed"||tt==="to_unsigned"||tt==="to_integer"||tt==="signed"||tt==="unsigned"||tt==="std_logic_vector"||tt==="resize"||tt==="shift_left"||tt==="shift_right"?{k:"call",name:Z,args:Q}:Q.length===1?{k:"index",target:{k:"id",name:Z},idx:Q[0]}:{k:"call",name:Z,args:Q}}return{k:"id",name:Z}}return t.next(),{k:"lit",val:0n,width:1,signed:!1}},x=()=>{var N;const M=t.next();if(!M)return{width:1,signed:!1};const B=M.lo;let _=1,D=B==="signed"||B==="integer";if(B==="integer"||B==="natural"||B==="positive")return _=32,t.matchLo("range")&&(a(),(t.matchLo("to")||t.matchLo("downto"))&&a()),{width:_,signed:D};if(((N=t.peek())==null?void 0:N.v)==="("){t.next();const z=a();if(t.matchLo("downto")||t.matchLo("to")){const K=a(),st=Wt(z,l,!0),Z=Wt(K,l,!0);_=Math.max(1,Math.abs(st-Z)+1)}t.matchExact(")")}return{width:_,signed:D}},S=M=>{var z,K,st,Z;const B=[];for(;!t.eof()&&((z=t.peek())==null?void 0:z.v)!==":"&&((K=t.peek())==null?void 0:K.v)!==";";){const A=t.next();A&&A.k==="id"&&B.push(A.v),t.matchExact(",")}if(!t.matchExact(":")){for(;!t.eof()&&((st=t.next())==null?void 0:st.v)!==";";);return[]}const{width:_,signed:D}=x();let N;for(t.matchExact(":=")&&(N=a());!t.eof()&&((Z=t.peek())==null?void 0:Z.v)!==";";)t.next();if(t.matchExact(";"),M&&N){const A=Wt(N,l,!0);for(const Q of B)l.set(Q,A),l.set(Q.toLowerCase(),A)}return B.map(A=>({name:A,width:_,signed:D,initExpr:N,isConst:M}))},b=()=>{var _;const M=t.next(),B=(M==null?void 0:M.v)??"";if(((_=t.peek())==null?void 0:_.v)==="("){t.next();const D=a();if(t.matchLo("downto")||t.matchLo("to")){const N=a();return t.matchExact(")"),{name:B,hi:D,lo:N}}return t.matchExact(")"),{name:B,idx:D}}return{name:B}},w=M=>{var D;const B=[];let _=0;for(;!t.eof()&&_++<4e3;){const N=t.peek();if(!N||M.has(N.lo))break;if(N.lo==="if")B.push(p());else if(N.lo==="case")B.push(k());else if(N.lo==="null")t.next(),t.matchExact(";"),B.push({k:"noop"});else if(N.k==="id"){const z=b();if(t.matchExact("<=")){const K=a();t.matchExact(";"),B.push({k:"assign",target:z,expr:K,nonBlocking:!0})}else if(t.matchExact(":=")){const K=a();t.matchExact(";"),B.push({k:"assign",target:z,expr:K,nonBlocking:!1})}else for(;!t.eof()&&((D=t.next())==null?void 0:D.v)!==";";);}else t.next()}return B},p=()=>{var D;t.matchLo("if");const M=a();t.matchLo("then");const B=w(new Set(["elsif","else","end"]));let _=[];if(((D=t.peek())==null?void 0:D.lo)==="elsif"){const N=()=>{var Z;t.matchLo("elsif");const z=a();t.matchLo("then");const K=w(new Set(["elsif","else","end"]));let st=[];return((Z=t.peek())==null?void 0:Z.lo)==="elsif"?st=[N()]:t.matchLo("else")&&(st=w(new Set(["end"]))),{k:"if",cond:z,thenBody:K,elseBody:st}};_=[N()]}else t.matchLo("else")&&(_=w(new Set(["end"])));return t.matchLo("end")&&(t.matchLo("if"),t.matchExact(";")),{k:"if",cond:M,thenBody:B,elseBody:_}},k=()=>{var N;t.matchLo("case");const M=a();t.matchLo("is");const B=[];let _=[],D=0;for(;!t.eof()&&((N=t.peek())==null?void 0:N.lo)!=="end"&&D++<500;){if(!t.matchLo("when")){t.next();continue}if(t.matchLo("others"))t.matchExact("=>"),_=w(new Set(["when","end"]));else{const z=[a()];for(;t.matchExact("|");)z.push(a());t.matchExact("=>");const K=w(new Set(["when","end"]));B.push({matches:z,body:K})}}return t.matchLo("end")&&(t.matchLo("case"),t.matchExact(";")),{k:"case",expr:M,branches:B,defaultBody:_}},E=M=>{if(M.k==="call"){if(M.name.toLowerCase()==="rising_edge")return"rising";if(M.name.toLowerCase()==="falling_edge")return"falling"}if(M.k==="attr"&&M.attr.toLowerCase()==="event")return"rising";if(M.k==="bin"){const B=E(M.left),_=E(M.right);return B!=="none"&&_!=="none"&&B!==_?"both":B!=="none"?B:_}return M.k==="un"?E(M.arg):"none"},y=M=>{let B="none";const _=D=>{D!=="none"&&(B==="none"?B=D:B!==D&&(B="both"))};for(const D of M)if(D.k==="if")_(E(D.cond)),_(y(D.thenBody)),_(y(D.elseBody));else if(D.k==="case"){for(const N of D.branches)_(y(N.body));_(y(D.defaultBody))}return B};for(;!t.eof()&&((C=t.peek())==null?void 0:C.lo)!=="architecture";)t.next();if(t.matchLo("architecture")){for(;!t.eof()&&((R=t.peek())==null?void 0:R.lo)!=="is";)t.next();t.matchLo("is");let M=0;for(;!t.eof()&&((Y=t.peek())==null?void 0:Y.lo)!=="begin"&&M++<2e3;){const _=(G=t.peek())==null?void 0:G.lo;_==="signal"?(t.next(),n.push(...S(!1))):_==="constant"?(t.next(),n.push(...S(!0))):t.next()}t.matchLo("begin");let B=0;for(;!t.eof()&&B++<2e3;){const _=t.peek();if(!_||_.lo==="end")break;let D=_.lo==="process";if(!D&&_.k==="id"&&((I=t.peek(1))==null?void 0:I.v)===":"&&(t.next(),t.next(),D=((T=t.peek())==null?void 0:T.lo)==="process"),D){if(t.matchLo("process"),t.matchExact("(")){let Z=1;for(;!t.eof()&&Z>0;){const A=t.next();(A==null?void 0:A.v)==="("?Z++:(A==null?void 0:A.v)===")"&&Z--}}t.matchLo("is");const N=[];let z=0;for(;!t.eof()&&((L=t.peek())==null?void 0:L.lo)!=="begin"&&z++<500;){const Z=($=t.peek())==null?void 0:$.lo;Z==="variable"?(t.next(),N.push(...S(!1))):Z==="constant"?(t.next(),N.push(...S(!0))):t.next()}t.matchLo("begin");const K=w(new Set(["end"]));t.matchLo("end")&&(t.matchLo("process"),((q=t.peek())==null?void 0:q.k)==="id"&&t.next(),t.matchExact(";"));const st=y(K);s.push({kind:st==="none"?"comb":"seq",edge:st==="none"?"rising":st,locals:N,body:K})}else if(((X=t.peek())==null?void 0:X.k)==="id"){const N=b();if(t.matchExact("<=")){const z=()=>{const K=a();if(t.matchLo("when")){const st=a();return t.matchLo("else")?{k:"if",cond:st,thenBody:[{k:"assign",target:N,expr:K,nonBlocking:!1}],elseBody:[z()]}:{k:"if",cond:st,thenBody:[{k:"assign",target:N,expr:K,nonBlocking:!1}],elseBody:[]}}return{k:"assign",target:N,expr:K,nonBlocking:!1}};r.push(z()),t.matchExact(";")}else for(;!t.eof()&&((J=t.next())==null?void 0:J.v)!==";";);}else t.next()}}return{decls:n,processes:s,concurrentStmts:r}}function ps(o){const i=[],e=o.length;let t=0;for(;t<e;){const n=o[t];if(n<=" "){t++;continue}if(n==="/"&&o[t+1]==="/"){for(;t<e&&o[t]!==`
`;)t++;continue}if(n==="/"&&o[t+1]==="*"){for(t+=2;t+1<e&&!(o[t]==="*"&&o[t+1]==="/");)t++;t+=2;continue}if(n==="`"){for(;t<e&&o[t]!==`
`;)t++;continue}if(n==='"'){for(t++;t<e&&o[t]!=='"';)o[t]==="\\"&&t++,t++;t<e&&t++,i.push({k:"num",v:"0"});continue}if(n==="'"&&t+1<e&&/[01bBdDhHoOsS]/.test(o[t+1])){let l="'";if(t++,/[sS]/.test(o[t])&&(l+=o[t++]),/[bBdDhHoO]/.test(o[t]))for(l+=o[t++];t<e&&/[0-9a-fA-FxXzZ?_]/.test(o[t]);)l+=o[t++];else l+=o[t++];i.push({k:"lit",v:l});continue}if(n>="0"&&n<="9"){let l="";for(;t<e&&/[0-9_]/.test(o[t]);)l+=o[t++];if(t<e&&o[t]==="'"){if(l+=o[t++],t<e&&/[sS]/.test(o[t])&&(l+=o[t++]),t<e&&/[bBdDhHoO]/.test(o[t]))for(l+=o[t++];t<e&&/[0-9a-fA-FxXzZ?_]/.test(o[t]);)l+=o[t++];i.push({k:"lit",v:l})}else i.push({k:"num",v:l});continue}if(/[A-Za-z_$]/.test(n)){let l="";for(;t<e&&/[A-Za-z0-9_$]/.test(o[t]);)l+=o[t++];i.push({k:"id",v:l});continue}const s=o.slice(t,t+3);if(s==="==="||s==="!=="||s==="<<<"||s===">>>"){i.push({k:"sym",v:s}),t+=3;continue}const r=o.slice(t,t+2);if(r==="<="||r===">="||r==="=="||r==="!="||r==="&&"||r==="||"||r==="<<"||r===">>"){i.push({k:"sym",v:r}),t+=2;continue}i.push({k:"sym",v:n}),t++}return i}function us(o){if(o==="'0")return{k:"fill",bit:0};if(o==="'1")return{k:"fill",bit:1};const i=o.match(/^([0-9_]*)'([sS]?)([bBdDhHoO])([0-9a-fA-FxXzZ?_]+)$/);if(!i)return{k:"lit",val:0n,width:32,signed:!1};const e=i[1]?Math.max(1,parseInt(i[1].replace(/_/g,""),10)):32,t=i[2].toLowerCase()==="s",n=i[3].toLowerCase(),s=n==="h"?16:n==="o"?8:n==="b"?2:10;return{k:"lit",val:ae(i[4],s),width:e,signed:t}}class ms{constructor(i){f(this,"pos",0);this.toks=i}eof(){return this.pos>=this.toks.length}peek(i=0){return this.toks[this.pos+i]}next(){return this.toks[this.pos++]}match(i){var e;return((e=this.peek())==null?void 0:e.v)===i?(this.pos++,!0):!1}}const fs=new Set(["reg","wire","logic","bit","int","integer","localparam","parameter"]);function vs(o,i){var C,R,Y,G,I;const e=ps(o),t=new ms(e),n=[],s=[],r=[],l=new Map(i),a=()=>c(),c=()=>{const T=d();if(t.match("?")){const L=a();t.match(":");const $=a();return{k:"tern",cond:T,thenExpr:L,elseExpr:$}}return T},d=()=>{let T=h();for(;t.match("||");)T={k:"bin",op:"||",left:T,right:h()};return T},h=()=>{let T=u();for(;t.match("&&");)T={k:"bin",op:"&&",left:T,right:u()};return T},u=()=>{let T=g();for(;t.match("|");)T={k:"bin",op:"|",left:T,right:g()};return T},g=()=>{let T=v();for(;t.match("^");)T={k:"bin",op:"^",left:T,right:v()};return T},v=()=>{let T=m();for(;t.match("&");)T={k:"bin",op:"&",left:T,right:m()};return T},m=()=>{var L;let T=x();for(;!t.eof();){const $=(L=t.peek())==null?void 0:L.v;if($==="=="||$==="!="||$==="==="||$==="!==")t.next(),T={k:"bin",op:$,left:T,right:x()};else break}return T},x=()=>{var L;let T=S();for(;!t.eof();){const $=(L=t.peek())==null?void 0:L.v;if($==="<"||$==="<="||$===">"||$===">=")t.next(),T={k:"bin",op:$,left:T,right:S()};else break}return T},S=()=>{var L;let T=b();for(;!t.eof();){const $=(L=t.peek())==null?void 0:L.v;if($==="<<"||$===">>"||$==="<<<"||$===">>>")t.next(),T={k:"bin",op:$,left:T,right:b()};else break}return T},b=()=>{var L;let T=w();for(;!t.eof();){const $=(L=t.peek())==null?void 0:L.v;if($==="+"||$==="-")t.next(),T={k:"bin",op:$,left:T,right:w()};else break}return T},w=()=>{var L;let T=p();for(;!t.eof();){const $=(L=t.peek())==null?void 0:L.v;if($==="*"||$==="/"||$==="%")t.next(),T={k:"bin",op:$,left:T,right:p()};else break}return T},p=()=>{var L;const T=(L=t.peek())==null?void 0:L.v;return T==="+"||T==="-"||T==="~"||T==="!"||T==="&"||T==="|"||T==="^"?(t.next(),{k:"un",op:T,arg:p()}):k()},k=()=>{const T=t.peek();if(!T)return{k:"lit",val:0n,width:32,signed:!1};if(T.k==="num")return t.next(),{k:"lit",val:ae(T.v,10),width:32,signed:!0};if(T.k==="lit")return t.next(),us(T.v);if(T.v==="("){t.next();const L=a();return t.match(")"),L}if(T.v==="{"){t.next();const L=a();if(t.match("{")){const q=[a()];for(;t.match(",");)q.push(a());t.match("}"),t.match("}");const X=q.length===1?q[0]:{k:"concat",items:q};return{k:"rep",count:L,item:X}}const $=[L];for(;t.match(",");)$.push(a());return t.match("}"),{k:"concat",items:$}}if(T.k==="id"){t.next();let L={k:"id",name:T.v};if(t.match("[")){const $=a();if(t.match(":")){const q=a();t.match("]"),L={k:"slice",target:L,hi:$,lo:q}}else t.match("]"),L={k:"index",target:L,idx:$}}return L}return t.next(),{k:"lit",val:0n,width:32,signed:!1}},E=()=>{var L;const T=((L=t.next())==null?void 0:L.v)??"";if(t.match("[")){const $=a();if(t.match(":")){const q=a();return t.match("]"),{name:T,hi:$,lo:q}}return t.match("]"),{name:T,idx:$}}return{name:T}},y=()=>{var L,$,q;const T=t.peek();if(!T)return{k:"noop"};if(T.v==="begin"){t.next(),t.match(":")&&t.next();const X=[];let J=0;for(;!t.eof()&&((L=t.peek())==null?void 0:L.v)!=="end"&&J++<2e3;)X.push(y());return t.match("end"),X.length===1?X[0]:{k:"if",cond:{k:"lit",val:1n,width:1,signed:!1},thenBody:X,elseBody:[]}}if(T.v==="if"){t.next(),t.match("(");const X=a();t.match(")");const J=y();let M=[];return t.match("else")&&(M=[y()]),{k:"if",cond:X,thenBody:[J],elseBody:M}}if(T.v==="case"||T.v==="casex"||T.v==="casez"){t.next(),t.match("(");const X=a();t.match(")");const J=[];let M=[],B=0;for(;!t.eof()&&(($=t.peek())==null?void 0:$.v)!=="endcase"&&B++<500;)if(t.match("default"))t.match(":"),M=[y()];else{const _=[a()];for(;t.match(",");)_.push(a());t.match(":"),J.push({matches:_,body:[y()]})}return t.match("endcase"),{k:"case",expr:X,branches:J,defaultBody:M}}if(T.v===";")return t.next(),{k:"noop"};if(T.k==="id"){const X=E();if(t.match("<=")){const J=a();return t.match(";"),{k:"assign",target:X,expr:J,nonBlocking:!0}}if(t.match("=")){const J=a();return t.match(";"),{k:"assign",target:X,expr:J,nonBlocking:!1}}for(;!t.eof()&&((q=t.next())==null?void 0:q.v)!==";";);return{k:"noop"}}return t.next(),{k:"noop"}};for(;!t.eof()&&((C=t.peek())==null?void 0:C.v)!=="module";)t.next();if(t.match("module")){for(;!t.eof()&&((R=t.next())==null?void 0:R.v)!==";";);let T=0;for(;!t.eof()&&((Y=t.peek())==null?void 0:Y.v)!=="endmodule"&&T++<2e3;){const L=t.peek();if(!L)break;if(fs.has(L.v)){const $=t.next().v,q=$==="localparam"||$==="parameter";let X=$==="int"||$==="integer",J=$==="int"||$==="integer"?32:1;for(;t.peek()&&(t.peek().v==="logic"||t.peek().v==="reg"||t.peek().v==="wire"||t.peek().v==="signed"||t.peek().v==="unsigned"||t.peek().v==="integer"||t.peek().v==="int");){const M=t.next().v;(M==="signed"||M==="int"||M==="integer")&&(X=!0),(M==="int"||M==="integer")&&(J=32)}if(t.match("[")){const M=a();t.match(":");const B=a();t.match("]");const _=Wt(M,l,!1),D=Wt(B,l,!1);J=Math.max(1,Math.abs(_-D)+1)}for(;!t.eof()&&((G=t.peek())==null?void 0:G.v)!==";";){const M=t.next();if(!M||M.k!=="id")continue;let B;if(t.match("=")&&(B=a(),q)){const _=Wt(B,l,!1);l.set(M.v,_)}n.push({name:M.v,width:J,signed:X,initExpr:B,isConst:q}),t.match(",")}t.match(";")}else if(L.v==="assign"){t.next();const $=E();if(t.match("=")){const q=a();t.match(";"),r.push({k:"assign",target:$,expr:q,nonBlocking:!1})}else for(;!t.eof()&&((I=t.next())==null?void 0:I.v)!==";";);}else if(L.v==="always"||L.v==="always_ff"||L.v==="always_comb"||L.v==="always_latch"){let q=t.next().v==="always_ff",X="rising";if(t.match("@")){if(t.match("*"))q=!1;else if(t.match("(")){let M=1,B=!1,_=!1,D=!1,N="none";for(;!t.eof()&&M>0;){const z=t.next();z.v==="("?M++:z.v===")"?M--:z.v==="*"?D=!0:z.v==="posedge"?(B=!0,N==="none"&&(N="pos")):z.v==="negedge"&&(_=!0,N==="none"&&(N="neg"))}D?q=!1:(B||_)&&(q=!0,X=N==="neg"?"falling":"rising")}}const J=y();s.push({kind:q?"seq":"comb",edge:X,locals:[],body:[J]})}else t.next()}}return{decls:n,processes:s,concurrentStmts:r}}function bs(o,i,e){return o==="vhdl"?gs(i,e):vs(i,e)}function hn(o,i,e,t){const n=o==="vhdl",s=bs(o,i,t),r=s.processes.length>0||s.concurrentStmts.length>0,l=new Map,a=new Map,c=()=>{a.clear();for(const[C,R]of t.entries())a.set(ut(C,n),V(BigInt(Math.trunc(R)),64,!0));const y={ci:n,signals:l,locals:new Map,consts:a,edge:{edge:"none",clk:""}};for(const C of s.decls)if(C.isConst&&C.initExpr){const R=nt(C.initExpr,y,C.width);a.set(ut(C.name,n),V(R.val,C.width,C.signed))}},d=()=>{l.clear(),c();for(const C of e)l.set(ut(C.name,n),V(0n,C.width,C.signed));const y={ci:n,signals:l,locals:new Map,consts:a,edge:{edge:"none",clk:""}};for(const C of s.decls){if(C.isConst)continue;const R=ut(C.name,n),Y=C.initExpr?nt(C.initExpr,y,C.width).val:0n;l.set(R,V(Y,C.width,C.signed))}};d();const h=(y,C)=>{const R=ut(y,n),Y=l.get(R);Y&&(Y.val=C&Et(Y.width))},u=s.processes.filter(y=>y.kind==="comb"),g=s.processes.filter(y=>y.kind==="seq"&&(y.edge==="rising"||y.edge==="both")),v=s.processes.filter(y=>y.kind==="seq"&&(y.edge==="falling"||y.edge==="both")),m=new Map,x=new Map,S=()=>{if(r&&!(s.concurrentStmts.length===0&&u.length===0))for(let y=0;y<6;y++){x.clear();for(const[R,Y]of l.entries())x.set(R,Y.val);if(s.concurrentStmts.length>0){const R={ci:n,signals:l,locals:m,consts:a,edge:{edge:"none",clk:""}};Nt(s.concurrentStmts,R,null)}for(const R of u){const Y=R.locals.length>0?new Map:m,G={ci:n,signals:l,locals:Y,consts:a,edge:{edge:"none",clk:""}};for(const I of R.locals){const T=I.initExpr?nt(I.initExpr,G,I.width).val:0n;Y.set(ut(I.name,n),V(T,I.width,I.signed))}Nt(R.body,G,null)}let C=!1;for(const[R,Y]of l.entries())if(x.get(R)!==Y.val){C=!0;break}if(!C)break}},b=(y,C)=>{if(!r)return;const R=[],Y=C==="rising"?g:v;for(const G of Y){const I=G.locals.length>0?new Map:m,T={ci:n,signals:l,locals:I,consts:a,edge:{edge:C,clk:y}};for(const L of G.locals){const $=L.initExpr?nt(L.initExpr,T,L.width).val:0n;I.set(ut(L.name,n),V($,L.width,L.signed))}Nt(G.body,T,R)}for(const G of R)dn(l,ut(G.target.name,n),G.val,G.hi,G.lo);S()},w=y=>{const C=l.get(ut(y,n));return C?C.val&Et(C.width):0n},p=new Set(e.map(y=>ut(y.name,n))),k=[],E=new Set;for(const y of s.decls){if(y.isConst)continue;const C=ut(y.name,n);p.has(C)||E.has(C)||(E.add(C),k.push({name:y.name,width:y.width,signed:y.signed}))}return{hasBehavior:r,resetInitial:d,setInput:h,evalCombinational:S,stepRisingEdge:y=>b(y,"rising"),stepFallingEdge:y=>b(y,"falling"),getValue:w,getInternalSignals:()=>k.map(y=>({...y}))}}const ve=2048;function ws(o){const i=[];let e=0;const t=o.length;let n=!1,s=!1;for(;e<t;){const a=o[e];if(n){i.push(a),s?s=!1:a==="\\"?s=!0:a==='"'&&(n=!1),e+=1;continue}if(a==='"'){n=!0,i.push(a),e+=1;continue}if(a==="/"&&e+1<t&&o[e+1]==="/"){for(i.push(" "," "),e+=2;e<t&&o[e]!==`
`&&o[e]!=="\r";)i.push(" "),e+=1;continue}if(a==="/"&&e+1<t&&o[e+1]==="*"){for(i.push(" "," "),e+=2;e<t;){if(o[e]==="*"&&e+1<t&&o[e+1]==="/"){i.push(" "," "),e+=2;break}i.push(o[e]===`
`||o[e]==="\r"?o[e]:" "),e+=1}continue}i.push(a),e+=1}const l=i.join("").split("");n=!1,s=!1;for(let a=0;a<l.length;a++){const c=l[a];if(n){s?s=!1:c==="\\"?s=!0:c==='"'&&(n=!1);continue}if(c==='"'){n=!0;continue}if(c===","){let d=a+1;for(;d<l.length&&/\s/.test(l[d]);)d+=1;d<l.length&&(l[d]==="}"||l[d]==="]")&&(l[a]=" ")}}return l.join("")}function ys(o,i){const e=i instanceof Error?i.message:String(i),t=/line\s+(\d+)\s+column\s+(\d+)/i.exec(e);if(t)return{message:e,line:parseInt(t[1],10),col:parseInt(t[2],10)};const n=/position\s+(\d+)/i.exec(e);if(n){const s=Math.min(Math.max(0,parseInt(n[1],10)),o.length);let r=1,l=1;for(let a=0;a<s;a++)o.charCodeAt(a)===10?(r+=1,l=1):l+=1;return{message:e,line:r,col:l}}return{message:e,line:1,col:1}}function gn(o){if(Array.isArray(o))return o.map(i=>String(i));if(typeof o=="string"){const i=o.trim();return i?i.split(/\s+/):[]}return[]}function xs(o){return o==="="||o>="2"&&o<="9"}function Ee(o){const i=o.trim().toLowerCase();return i.endsWith(".json")||i.endsWith(".wavedrom")}function Se(o){return/"signal"\s*:/.test(o)}function se(o){if(!o.trim())return{ok:!1,error:"Stimulus JSON is empty.",line:1,col:1};const e=ws(o);let t;try{t=JSON.parse(e)}catch(u){const g=ys(o,u);return{ok:!1,error:`Invalid WaveJSON syntax: ${g.message}`,line:g.line,col:g.col}}if(!t||typeof t!="object"||Array.isArray(t))return{ok:!1,error:'WaveJSON root must be a JSON object with a "signal" array.',line:1,col:1};const n=t;if(!Array.isArray(n.signal))return{ok:!1,error:'WaveJSON object must include a "signal" array.',line:1,col:1};const s=[],r=[],l=(u,g)=>{for(const v of u){if(Array.isArray(v)){if(v.length===0)continue;const k=typeof v[0]=="string"?v[0]:"";l(v.slice(1),k?[...g,k]:g);continue}if(!v||typeof v!="object"){r.push('Ignored non-object entry in "signal" array.');continue}const m=v;if(Object.keys(m).length===0)continue;const x=typeof m.name=="string"?m.name.trim():"",S=typeof m.wave=="string"?m.wave:"";if(!x&&!S)continue;if(!x){r.push('Signal entry with a "wave" string is missing a "name".');continue}const b=typeof m.period=="number"&&Number.isFinite(m.period)?m.period:1,w=b>0?Math.min(b,64):1,p=typeof m.phase=="number"&&Number.isFinite(m.phase)?m.phase:0;s.push({name:x,wave:S,data:gn(m.data),period:w,phase:p,groupPath:g})}};if(l(n.signal,[]),s.length===0)return{ok:!1,error:'WaveJSON "signal" array must define at least one named signal.',line:1,col:1};let a=0;for(const u of s){const g=Math.ceil(u.wave.length*u.period);g>a&&(a=g)}if(a<=0)return{ok:!1,error:'WaveJSON signals have empty "wave" strings (0 cycles).',line:1,col:1};a>ve&&(r.push(`Clamped stimulus length from ${a} to ${ve} cycles.`),a=ve);const c=n.config&&typeof n.config=="object"&&!Array.isArray(n.config)?n.config:void 0,d=c&&typeof c.clkPeriodNs=="number"&&Number.isFinite(c.clkPeriodNs)?c.clkPeriodNs:10,h=d>=2?Math.round(d):10;return{ok:!0,doc:n,signals:s,cycles:a,clkPeriodNs:h,warnings:r}}function pn(o,i){const e=[],t=Math.max(1,Math.round(o.period));let n=0,s="0",r="=",l;for(let a=0;a<o.wave.length&&e.length<i;a++){const c=o.wave[a];let d,h=r,u=l,g=!0;c==="."?(d=s,g=!1):c==="|"?(d="|",g=!1):c==="p"||c==="P"||c==="n"||c==="N"?(d=c,u=void 0,s=c,l=void 0):c==="0"||c==="l"||c==="L"?(d="0",u=void 0,g=s!=="0",s="0",l=void 0):c==="1"||c==="h"||c==="H"?(d="1",u=void 0,g=s!=="1",s="1",l=void 0):xs(c)?(d="data",h=c,u=n<o.data.length?o.data[n]:"",n+=1,g=!0,s="data",r=c,l=u):c==="x"||c==="X"?(d="x",u=void 0,g=s!=="x",s="x",l=void 0):c==="z"||c==="Z"?(d="z",u=void 0,g=s!=="z",s="z",l=void 0):c==="u"||c==="U"?(d="u",u=void 0,g=s!=="u",s="u",l=void 0):c==="d"||c==="D"?(d="d",u=void 0,g=s!=="d",s="d",l=void 0):(d=s,g=!1);for(let v=0;v<t&&e.length<i;v++)e.push({kind:d,rawToken:v===0?c:".",colorCode:h,label:u,isTransition:v===0?g:!1})}for(;e.length<i;)e.push({kind:s,rawToken:".",colorCode:r,label:l,isTransition:!1});return e}function bt(o,i){const e=Math.max(1,i);return o&(1n<<BigInt(e))-1n}function Es(o,i,e,t=0){const n=o.trim().replace(/_/g,"");if(!n||/^[xz?]+$/i.test(n))return 0n;const s=/^q(\d+)\(\s*([+-]?\d+(?:\.\d+)?)\s*\)$/i.exec(n);if(s){const g=parseInt(s[1],10),v=parseFloat(s[2]);if(Number.isFinite(v)){const m=Math.round(v*Math.pow(2,g));return Number.isFinite(m)?bt(BigInt(m),i):null}}const r=/^x"([0-9a-f]+)"$/i.exec(n);if(r)return bt(BigInt(`0x${r[1]}`),i);const l=/^b"([01]+)"$/i.exec(n);if(l)return bt(BigInt(`0b${l[1]}`),i);const a=/^([+-])?\d*'s?h([0-9a-f]+)$/i.exec(n);if(a){const g=BigInt(`0x${a[2]}`);return bt(a[1]==="-"?-g:g,i)}const c=/^([+-])?\d*'s?b([01]+)$/i.exec(n);if(c){const g=BigInt(`0b${c[2]}`);return bt(c[1]==="-"?-g:g,i)}const d=/^([+-])?\d*'s?d([+-]?\d+)$/i.exec(n);if(d){const g=BigInt(d[2]);return bt(d[1]==="-"?-g:g,i)}const h=/^([+-])?0x([0-9a-f]+)$/i.exec(n);if(h){const g=BigInt(`0x${h[2]}`);return bt(h[1]==="-"?-g:g,i)}const u=/^([+-])?0b([01]+)$/i.exec(n);if(u){const g=BigInt(`0b${u[2]}`);return bt(u[1]==="-"?-g:g,i)}if(/^[+-]?\d+\.\d+$/.test(n)){const g=parseFloat(n);if(Number.isFinite(g)){const v=t>0?Math.round(g*Math.pow(2,t)):Math.round(g);return Number.isFinite(v)?bt(BigInt(v),i):null}}return/^[+-]?\d+$/.test(n)?bt(BigInt(n),i):null}function Ss(o,i){if(o.has(i))return o.get(i);const e=i.toLowerCase();for(const[t,n]of o.entries())if(t.toLowerCase()===e)return n;return null}function ks(o,i){const e=Math.max(2,Math.ceil(i/4));return`0x${(BigInt(o)&(1n<<BigInt(Math.max(1,i)))-1n).toString(16).toUpperCase().padStart(e,"0")}`}function Cs(o,i=16){const e=Math.max(8,Math.min(i,64)),t=o.ports.filter(l=>l.dir==="in"),n=Ss(o.constants,"G_FRAC")??0,s=[];for(let l=0;l<t.length;l++){const a=t[l],c=a.name.toLowerCase();if(/^clk/i.test(c)){s.push({name:a.name,wave:`p${".".repeat(e-1)}`});continue}if(/^rst/i.test(c)){const h=/_n(_i)?$/i.test(c)?`0.1${".".repeat(e-3)}`:`1.0${".".repeat(e-3)}`;s.push({name:a.name,wave:h});continue}if(a.width===1){if(/^(en|valid)/i.test(c)){const d=["0","."];for(let h=2;h<e;h++)h===2?d.push("1"):h===7?d.push("0"):h===8?d.push("1"):d.push(".");s.push({name:a.name,wave:d.join("")})}else if(/^req/i.test(c)){const d=["0","."];for(let h=2;h<e;h++)h===2?d.push("1"):h===4?d.push("0"):h===7?d.push("1"):h===10?d.push("0"):d.push(".");s.push({name:a.name,wave:d.join("")})}else{const d=["0","."];for(let h=2;h<e;h++)d.push((h+l)%4===2?"1":(h+l)%4===0?"0":".");s.push({name:a.name,wave:d.join("")})}continue}if(n>0&&/^a(_i)?$/i.test(c)){const d=["0.5","0.75","1.0","0.5","-0.5","-0.75","-0.25","0.25"],h=Math.min(d.length,e-2),u=`0.${"=".repeat(h)}${".".repeat(Math.max(0,e-2-h))}`;s.push({name:a.name,wave:u,data:d.slice(0,h)})}else if(n>0&&/^x(_i)?$/i.test(c)){const d=["1.0","0.5","0.75","-0.5","1.0","0.5","-1.0","0.75"],h=Math.min(d.length,e-2),u=`0.${"=".repeat(h)}${".".repeat(Math.max(0,e-2-h))}`;s.push({name:a.name,wave:u,data:d.slice(0,h)})}else if(n>0&&/^b(_i)?$/i.test(c)){const d=["0.25","0.125","-0.25","0.5"],h=["0","."],u=[];for(let g=2;g<e;g++)(g-2)%2===0&&u.length<d.length?(h.push("="),u.push(d[u.length])):h.push(".");s.push({name:a.name,wave:h.join(""),data:u})}else{const d=[165,60,90,255,18,72],h=["0","."],u=[];for(let g=2;g<e;g++)if((g-2)%2===0&&u.length<d.length){h.push("=");const v=d[(u.length+l)%d.length];u.push(ks(v,a.width))}else h.push(".");s.push({name:a.name,wave:h.join(""),data:u})}}const r={head:{text:`${o.moduleName} stimulus`,tick:0},config:{hscale:1,clkPeriodNs:10},signal:s};return`${JSON.stringify(r,null,2)}
`}const _s="http://www.w3.org/2000/svg";function gt(o,i={}){const e=document.createElementNS(_s,o);for(const[t,n]of Object.entries(i))e.setAttribute(t,String(n));return e}const Je={"=":"var(--bg-secondary, #f3f4f6)",2:"rgba(217, 119, 6, 0.16)",3:"rgba(29, 78, 216, 0.15)",4:"rgba(21, 128, 61, 0.16)",5:"rgba(15, 118, 110, 0.16)",6:"rgba(190, 24, 93, 0.15)",7:"rgba(100, 116, 139, 0.18)",8:"rgba(124, 58, 237, 0.15)",9:"rgba(180, 83, 9, 0.18)"};function un(o,i,e,t){for(const n of o){if(Array.isArray(n)){if(n.length===0)continue;const c=typeof n[0]=="string"?n[0]:"",d=e.length;un(n.slice(1),i+1,e,t);const h=e.length-1;c&&h>=d&&t.push({label:c,startRow:d,endRow:h,depth:i});continue}if(!n||typeof n!="object"||Object.keys(n).length===0){e.push({kind:"spacer",depth:i});continue}const s=typeof n.name=="string"?n.name.trim():"",r=typeof n.wave=="string"?n.wave:"";if(!s&&!r){e.push({kind:"spacer",depth:i});continue}const l=typeof n.period=="number"&&Number.isFinite(n.period)&&n.period>0?Math.min(n.period,64):1,a=typeof n.phase=="number"&&Number.isFinite(n.phase)?n.phase:0;e.push({kind:"signal",depth:i,sig:{name:s||"?",wave:r,data:gn(n.data),period:l,phase:a,groupPath:[]}})}}function Ts(o,i,e){var T,L,$,q,X,J,M,B;e.innerHTML="";const t=[],n=[];un(o.signal,0,t,n);const s=o.config&&typeof o.config.hscale=="number"&&o.config.hscale>0?Math.min(Math.max(o.config.hscale,.5),4):1,r=Math.round(44*s),l=28,a=5,d=l-a-5,h=4,u=t.reduce((_,D)=>{var N;return Math.max(_,((N=D.sig)==null?void 0:N.name.length)??0)},6),v=n.reduce((_,D)=>Math.max(_,D.depth+1),0)*16,m=Math.min(Math.max(76,u*7.2+18),160)+v,x=!!((T=o.head)!=null&&T.text),S=!!((L=o.foot)!=null&&L.text),b=typeof(($=o.head)==null?void 0:$.tick)=="number"?o.head.tick:0;((q=o.head)==null?void 0:q.tick)!==void 0||((X=o.head)==null||X.tock);const w=(x?20:6)+16,p=S?22:8,E=Math.round(m+i*r+14),y=Math.round(w+t.length*l+p),C=gt("svg",{class:"hdl-pg-wd-svg",width:E,height:y,viewBox:`0 0 ${E} ${y}`,role:"img","aria-label":((J=o.head)==null?void 0:J.text)||"WaveDrom Stimulus Preview"}),R=gt("defs"),Y=gt("pattern",{id:"hdl-pg-wd-hatch",width:6,height:6,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"});if(Y.appendChild(gt("line",{x1:0,y1:0,x2:0,y2:6,stroke:"var(--text-secondary, #6b7280)","stroke-width":1.2,"stroke-opacity":.55})),R.appendChild(Y),C.appendChild(R),x&&((M=o.head)!=null&&M.text)){const _=gt("text",{x:m,y:15,fill:"var(--text-primary, #111315)","font-size":11,"font-weight":600,"font-family":"var(--font-mono, ui-monospace, monospace)"});_.textContent=o.head.text,C.appendChild(_)}const G=gt("g",{class:"hdl-pg-wd-grid"}),I=w+t.length*l;for(let _=0;_<=i;_++){const D=m+_*r;if(G.appendChild(gt("line",{x1:D,y1:w-2,x2:D,y2:I,stroke:"var(--border-subtle, #dcdfe4)","stroke-width":1,"stroke-dasharray":_===0||_===i?"":"2,3"})),_<i){const N=gt("text",{x:D+3,y:w-5,fill:"var(--text-secondary, #5a6270)","font-size":9.5,"font-family":"var(--font-mono, ui-monospace, monospace)"});N.textContent=String(b+_),G.appendChild(N)}}C.appendChild(G);for(const _ of n){const D=6+_.depth*14,N=w+_.startRow*l+4,z=w+(_.endRow+1)*l-4;C.appendChild(gt("path",{d:`M ${D+5} ${N} L ${D} ${N} L ${D} ${z} L ${D+5} ${z}`,fill:"none",stroke:"var(--border-strong, #9ca3af)","stroke-width":1}))}if(t.forEach((_,D)=>{if(_.kind!=="signal"||!_.sig)return;const N=w+D*l,z=N+a,K=N+a+d,st=(z+K)/2;D%2===1&&C.appendChild(gt("rect",{x:m,y:N,width:i*r,height:l,fill:"color-mix(in srgb, var(--text-primary, #111315) 2.5%, transparent)"}));const Z=gt("text",{x:m-8,y:st+3.5,"text-anchor":"end",fill:"var(--text-primary, #111315)","font-size":11,"font-family":"var(--font-mono, ui-monospace, monospace)"});Z.textContent=_.sig.name,C.appendChild(Z);const A=pn(_.sig,i);let Q=0,tt=null;for(;Q<A.length;){const H=A[Q],O=m+Q*r;if(H.kind==="p"||H.kind==="P"||H.kind==="n"||H.kind==="N"){const U=H.kind==="p"||H.kind==="P",j=H.kind==="P"||H.kind==="N",et=O+r/2,ot=O+r,ct=U?z:K,ft=U?K:z,pt=`M ${O} ${ft} L ${O} ${ct} L ${et} ${ct} L ${et} ${ft} L ${ot} ${ft}`;if(C.appendChild(gt("path",{d:pt,fill:"none",stroke:"var(--accent-primary, #1d4ed8)","stroke-width":1.4})),j){const ht=st,kt=U?`M ${O-3} ${ht+3} L ${O} ${ht-3} L ${O+3} ${ht+3}`:`M ${O-3} ${ht-3} L ${O} ${ht+3} L ${O+3} ${ht-3}`;C.appendChild(gt("path",{d:kt,fill:"none",stroke:"var(--accent-primary, #1d4ed8)","stroke-width":1.2}))}tt=U?0:1,Q+=1;continue}if(H.kind==="data"){let U=Q+1;for(;U<A.length&&A[U].kind==="data"&&!A[U].isTransition;)U+=1;const j=m+U*r,et=j-O,ot=Math.min(h,et/4),ct=Je[H.colorCode]??Je["="],ft=[`${O},${st}`,`${O+ot},${z}`,`${j-ot},${z}`,`${j},${st}`,`${j-ot},${K}`,`${O+ot},${K}`].join(" ");if(C.appendChild(gt("polygon",{points:ft,fill:ct,stroke:"var(--text-primary, #111315)","stroke-width":1.25})),H.label){const pt=Math.max(1,Math.floor((et-ot*2-4)/6.3)),ht=H.label.length>pt?`${H.label.slice(0,Math.max(1,pt-1))}..`:H.label,kt=gt("text",{x:O+et/2,y:st+3.5,"text-anchor":"middle",fill:"var(--text-primary, #111315)","font-size":10,"font-family":"var(--font-mono, ui-monospace, monospace)"});kt.textContent=ht,C.appendChild(kt)}tt=null,Q=U;continue}if(H.kind==="x"){let U=Q+1;for(;U<A.length&&A[U].kind==="x";)U+=1;const j=m+U*r,et=j-O,ot=Math.min(h,et/4),ct=[`${O},${st}`,`${O+ot},${z}`,`${j-ot},${z}`,`${j},${st}`,`${j-ot},${K}`,`${O+ot},${K}`].join(" ");C.appendChild(gt("polygon",{points:ct,fill:"url(#hdl-pg-wd-hatch)",stroke:"var(--text-secondary, #5a6270)","stroke-width":1.15})),tt=null,Q=U;continue}if(H.kind==="z"){let U=Q+1;for(;U<A.length&&A[U].kind==="z";)U+=1;const j=m+U*r;C.appendChild(gt("line",{x1:O,y1:st,x2:j,y2:st,stroke:"var(--text-secondary, #5a6270)","stroke-width":1.4,"stroke-dasharray":"4,2"})),tt=null,Q=U;continue}if(H.kind==="|"){const U=O+r/2,j=tt===1?z:tt===0?K:st;C.appendChild(gt("line",{x1:O,y1:j,x2:O+r,y2:j,stroke:"var(--text-primary, #111315)","stroke-width":1.2})),C.appendChild(gt("path",{d:`M ${U-4} ${K+2} L ${U-1} ${z-2} M ${U+1} ${K+2} L ${U+4} ${z-2}`,fill:"none",stroke:"var(--text-secondary, #5a6270)","stroke-width":1.2})),Q+=1;continue}const at=H.kind==="1"||H.kind==="u"?1:0,lt=at===1?z:K,St=O+r,F=H.kind==="u"||H.kind==="d"?"var(--text-secondary, #5a6270)":"var(--text-primary, #111315)";let rt;tt!==null&&tt!==at?rt=`M ${O} ${tt===1?z:K} L ${O+h} ${lt} L ${St} ${lt}`:rt=`M ${O} ${lt} L ${St} ${lt}`,C.appendChild(gt("path",{d:rt,fill:"none",stroke:F,"stroke-width":1.4,"stroke-dasharray":H.kind==="u"||H.kind==="d"?"3,2":""})),tt=at,Q+=1}}),S&&((B=o.foot)!=null&&B.text)){const _=gt("text",{x:m,y:I+15,fill:"var(--text-secondary, #5a6270)","font-size":10,"font-family":"var(--font-mono, ui-monospace, monospace)"});_.textContent=o.foot.text,C.appendChild(_)}return e.appendChild(C),C}const ie=10,Ms=ie/2;function mn(o){return o==="vhdl"||o==="verilog"||o==="systemverilog"}function fi(o,i){const e=le(o,i),t=ce(o,i),n=de(o,i,t);return n.length===0?null:{lang:o,moduleName:e,ports:n,constants:t,code:i}}function Ke(o){const i=o.files.filter(c=>c.category==="sources");if(i.length===0)return{ok:!1,error:"No source files found in project under sources/."};const t=i.find(c=>c.id===o.activeFileId)??i[0],n=mn(t.lang)?t.lang:o.defaultLang,s=[t.content,...i.filter(c=>c.id!==t.id).map(c=>c.content)].join(`

`),r=le(n,s),l=ce(n,s),a=de(n,s,l);return a.length===0?{ok:!1,error:`Could not parse any ${n.toUpperCase()} entity/module ports.`}:{ok:!0,dut:{lang:n,moduleName:r,ports:a,constants:l,code:s}}}function fn(o,i,e){const t=[...i.map(r=>({key:r.name,name:r.name,width:r.width,isInternal:!1})),...e.map(r=>({key:`internal.${r.name}`,name:r.name,width:r.width,isInternal:!0}))],n=new Map;t.forEach((r,l)=>{const a=33+l%93,c=Math.floor(l/93),d=c===0?String.fromCharCode(a):String.fromCharCode(33+(c-1)%93)+String.fromCharCode(a);n.set(r.key,d)});const s=["$date",`  ${new Date().toISOString()}`,"$end","$version","  HDL Playground Deterministic RTL Simulator 2.0","$end","$timescale 1ns $end",`$scope module ${o} $end`];for(const r of i){const l=n.get(r.name);s.push(`$var wire ${r.width} ${l} ${r.name} $end`)}if(e.length>0){s.push("$scope module internal $end");for(const r of e){const l=n.get(`internal.${r.name}`);s.push(`$var reg ${r.width} ${l} ${r.name} $end`)}s.push("$upscope $end")}return s.push("$upscope $end"),s.push("$enddefinitions $end"),{lines:s,vcdIds:n,allTraced:t}}function ke(o){const i=o.files.filter(n=>n.category==="tests");if(i.length===0)return;const e=i.find(n=>n.id===o.activeFileId);if(e&&Ee(e.name)&&(/^stimulus\.json$/i.test(e.name)||Se(e.content)))return e;const t=i.find(n=>n.name.toLowerCase()==="stimulus.json");return t||i.find(n=>Ee(n.name)&&Se(n.content))}function Bs(o,i,e,t){switch(o.kind){case"1":case"u":return 1n;case"0":case"d":case"x":case"z":case"|":return 0n;case"p":case"P":case"n":case"N":return 0n;case"data":{const n=o.label??"";if(!n.trim())return 0n;const s=Es(n,i.width,i.signed,e);return s===null?(t.add(`[STIM] Warning: Could not parse data value "${n}" for port "${i.name}"; driving 0.`),0n):bt(s,i.width)}}}function Ps(o,i,e,t="tests/stimulus.json",n){var lt,St;const s=performance.now(),r=[],l=se(e);if(!l.ok){const F=l.line?` (line ${l.line})`:"";return{ok:!1,vcd:"",logs:[`[STIM] Error in ${t}${F}: ${l.error}`],cycles:0,durationMs:Math.max(.1,performance.now()-s)}}for(const F of l.warnings)r.push(`[STIM] Warning: ${F}`);const a=le(o,i),c=ce(o,i),d=de(o,i,c);if(d.length===0)return{ok:!1,vcd:"",logs:[`[SIM] Error: Could not parse any ${o.toUpperCase()} entity/module ports.`],cycles:0,durationMs:Math.max(.1,performance.now()-s)};const h=l.cycles,u=l.clkPeriodNs,g=Math.max(1,Math.floor(u/2)),v=bn(i,d),m=hn(o,i,d,c),x=m.hasBehavior?"rtl-ast":v,S=m.hasBehavior?m.getInternalSignals():[],b=new Map,w=new Map;for(const F of d)b.set(F.name,F),w.set(F.name.toLowerCase(),F);const p=new Map;let k;for(const F of l.signals){const rt=b.get(F.name)??(o==="vhdl"?w.get(F.name.toLowerCase()):void 0);if(!rt){r.push(`[STIM] Warning: Signal "${F.name}" in ${t} does not match any port on "${a}".`);continue}if(rt.dir==="out"){r.push(`[STIM] Note: Output port "${rt.name}" in ${t} is driven by the DUT (ignored as input stimulus).`);continue}const U=pn(F,h);p.set(rt.name,U),!k&&U.some(j=>j.kind==="p"||j.kind==="P"||j.kind==="n"||j.kind==="N")&&(k=rt)}const E=k??d.find(F=>F.dir==="in"&&/^clk/i.test(F.name)),y=E?p.get(E.name):void 0;E&&!y&&r.push(`[STIM] Note: Clock port "${E.name}" is not listed in ${t}; driving default posedge clock (${u}ns).`);const C=p.size;r.push(`[STIM] Loaded WaveJSON stimulus from ${t} (${h} cycles, clk=${u}ns, ${C} input(s) driven)`),r.push(`[SIM] Elaborated top "${a}" (${o.toUpperCase()}, ${d.length} ports, ${S.length} internal, model=${x})`);const{lines:R,vcdIds:Y,allTraced:G}=fn(a,d,S),I=new Map;for(const F of d)I.set(F.name,0n);for(const F of S)I.set(`internal.${F.name}`,0n);const T=Te(c,"G_FRAC",!0),L=d.find(F=>/^a(_i)?$/i.test(F.name)),$=d.find(F=>/^y(_o)?$/i.test(F.name)),q=T!==null&&T>0?T:v==="mac"&&((L==null?void 0:L.width)??0)>=16&&($==null?void 0:$.width)===(L==null?void 0:L.width)?Math.max(0,((L==null?void 0:L.width)??16)-8):0,X=new Set,J=new Map,M=(F,rt=!1)=>{const U=[];for(const j of G){if(j.isInternal&&!m.hasBehavior)continue;const et=I.get(j.key)??0n,ot=j.width===1?et&1n:bt(et,j.width);if(!rt&&J.get(j.key)===ot)continue;J.set(j.key,ot);const ct=Y.get(j.key);j.width===1?U.push(`${ot===1n?"1":"0"}${ct}`):U.push(`b${wn(ot,j.width)} ${ct}`)}U.length>0&&(R.push(`#${F}`),R.push(...U))},B=()=>{for(const F of d)I.set(F.name,m.getValue(F.name));for(const F of S)I.set(`internal.${F.name}`,m.getValue(F.name))},_=F=>{for(const rt of d){if(rt.dir!=="in"||rt===E)continue;const U=p.get(rt.name),j=U?Bs(U[F],rt,q,X):0n;m.hasBehavior&&m.setInput(rt.name,j),I.set(rt.name,j)}};let D=0n,N=0n,z=0n,K=0n,st=0n,Z=0n,A=0n,Q=0n;const tt=d.find(F=>F.dir==="in"&&/^rst/i.test(F.name)),H=tt?/_n(_i)?$/i.test(tt.name):!0,O=F=>{const rt=tt?I.get(tt.name)??0n:H?1n:0n,U=tt?H?(rt&1n)===0n:(rt&1n)===1n:!1;if(v==="mac"){const j=d.find(mt=>/^a(_i)?$/i.test(mt.name)),et=d.find(mt=>/^x(_i)?$/i.test(mt.name)),ot=d.find(mt=>/^b(_i)?$/i.test(mt.name)),ct=d.find(mt=>/^y(_o)?$/i.test(mt.name)),ft=d.find(mt=>/^valid(_i)?$/i.test(mt.name)),pt=d.find(mt=>/^valid_o$/i.test(mt.name)),ht=(j==null?void 0:j.width)??8,kt=(et==null?void 0:et.width)??8,Ht=(ot==null?void 0:ot.width)??16,_t=(ct==null?void 0:ct.width)??16,Ft=BigInt(Ct(Number(j?I.get(j.name)??0n:0n),ht)),jt=BigInt(Ct(Number(et?I.get(et.name)??0n:0n),kt)),Bt=BigInt(Ct(Number(ot?I.get(ot.name)??0n:0n),Ht)),Vt=ft?(I.get(ft.name)??0n)&1n:0n;if(U)D=0n,N=0n,z=0n,K=0n,st=0n;else{K=bt(D+N,_t),st=z;const mt=q>0?Ft*jt>>BigInt(q):Ft*jt;D=BigInt(Ct(Number(bt(mt,_t)),_t)),N=BigInt(Ct(Number(bt(Bt,_t)),_t)),z=Vt}ct&&I.set(ct.name,K),pt&&I.set(pt.name,st)}else if(v==="counter"){const j=d.find(ht=>/^en/i.test(ht.name)),et=d.find(ht=>/^count/i.test(ht.name)),ot=d.find(ht=>/^overflow/i.test(ht.name)),ct=j?(I.get(j.name)??0n)&1n:1n,ft=(et==null?void 0:et.width)??8,pt=(1n<<BigInt(ft))-1n;U?(Z=0n,A=0n):ct===1n?Z===pt?(Z=0n,A=1n):(Z=Z+1n&pt,A=0n):A=0n,et&&I.set(et.name,Z),ot&&I.set(ot.name,A)}else if(v==="fsm"){const j=d.find(pt=>/^req/i.test(pt.name)),et=d.find(pt=>/^state/i.test(pt.name)),ot=d.find(pt=>/^grant/i.test(pt.name)),ct=d.find(pt=>/^busy/i.test(pt.name)),ft=j?(I.get(j.name)??0n)&1n:0n;U?Q=0n:Q===0n?Q=ft===1n?1n:0n:Q===1n?Q=2n:Q=ft===1n?2n:0n,et&&I.set(et.name,Q),ot&&I.set(ot.name,Q===1n?1n:0n),ct&&I.set(ct.name,Q===1n||Q===2n?1n:0n)}else{let j=0n;for(const et of d)et.dir==="in"&&et!==E&&et!==tt&&(j^=I.get(et.name)??0n);for(const et of d)et.dir==="out"&&I.set(et.name,U?0n:bt(j+BigInt(F),et.width))}};if(m.hasBehavior&&m.resetInitial(),_(0),E){const F=((lt=y==null?void 0:y[0])==null?void 0:lt.kind)??"p",rt=F==="n"||F==="N"||F==="1"?1n:0n;m.hasBehavior&&m.setInput(E.name,rt),I.set(E.name,rt)}m.hasBehavior&&(m.evalCombinational(),B()),M(0,!0);for(let F=0;F<h;F++){const rt=F*u+g,U=(F+1)*u;_(F),m.hasBehavior&&m.evalCombinational();const j=E?((St=y==null?void 0:y[F])==null?void 0:St.kind)??"p":"0";if(E&&(j==="p"||j==="P"))m.hasBehavior?(m.setInput(E.name,1n),m.stepRisingEdge(E.name),B()):(I.set(E.name,1n),O(F)),M(rt),m.hasBehavior?(m.setInput(E.name,0n),m.stepFallingEdge(E.name),B()):I.set(E.name,0n),M(U);else if(E&&(j==="n"||j==="N"))m.hasBehavior?(m.setInput(E.name,0n),m.stepFallingEdge(E.name),B()):I.set(E.name,0n),M(rt),m.hasBehavior?(m.setInput(E.name,1n),m.stepRisingEdge(E.name),B()):(I.set(E.name,1n),O(F)),M(U);else{if(E){const et=j==="1"||j==="u"?1n:0n;m.hasBehavior&&m.setInput(E.name,et),I.set(E.name,et)}m.hasBehavior&&(m.evalCombinational(),B()),M(rt),M(U)}}for(const F of X)r.push(F);const at=Math.max(.1,performance.now()-s);return r.push(`[SIM] Completed ${h} cycles (${h*u} ns) in ${at.toFixed(2)} ms.`),{ok:!0,vcd:R.join(`
`)+`
`,logs:r,cycles:h,durationMs:at}}function Ls(o,i,e){const t=o.files.filter(u=>u.category==="sources");if(t.length===0)return{ok:!1,vcd:"",logs:["[SIM] Error: No source files found in project under sources/."],cycles:0,durationMs:.1};const s=t.find(u=>u.id===o.activeFileId)??t[0],r=mn(s.lang)?s.lang:o.defaultLang,l=t.map(u=>`sources/${u.name}`).join(", "),a=[s.content,...t.filter(u=>u.id!==s.id).map(u=>u.content)].join(`

`),c=e??ke(o),d=c?Ps(r,a,c.content,`${c.category}/${c.name}`):Ds(r,a,32),h=`[SIM] Project "${o.name}": primary=sources/${s.name}, sources=[${l}]`;return{...d,logs:[h,...d.logs]}}function Ds(o,i,e=32){var Z;const t=performance.now(),n=[],s=le(o,i),r=ce(o,i),l=de(o,i,r);if(l.length===0)return{ok:!1,vcd:"",logs:[`[SIM] Error: Could not parse any ${o.toUpperCase()} entity/module ports.`],cycles:0,durationMs:Math.max(.1,performance.now()-t)};const a=bn(i,l),c=hn(o,i,l,r),d=c.hasBehavior?"rtl-ast":a,h=c.hasBehavior?c.getInternalSignals():[];n.push(`[SIM] Elaborated top "${s}" (${o.toUpperCase()}, ${l.length} ports, ${h.length} internal, model=${d})`);const{lines:u,vcdIds:g,allTraced:v}=fn(s,l,h),m=new Map,x=new Map;for(const A of l)m.set(A.name,0),x.set(A.name,0n);for(const A of h)x.set(`internal.${A.name}`,0n);const S=l.find(A=>/^a(_i)?$/i.test(A.name)),b=l.find(A=>/^x(_i)?$/i.test(A.name)),w=l.find(A=>/^b(_i)?$/i.test(A.name)),p=l.find(A=>/^y(_o)?$/i.test(A.name)),k=(S==null?void 0:S.width)??8,E=(b==null?void 0:b.width)??8,y=(w==null?void 0:w.width)??16,C=(p==null?void 0:p.width)??16,R=Te(r,"G_FRAC",!0),Y=R!==null&&R>0?R:a==="mac"&&k>=16&&C===k?Math.max(0,k-8):0;let G=0,I=0,T=0,L=0,$=0,q=0,X=0,J=0;const M=new Map,B=new Map,_=(A,Q=!1)=>{const tt=[];for(const H of v){if(H.isInternal&&!c.hasBehavior)continue;const O=g.get(H.key);if(c.hasBehavior){const at=x.get(H.key)??0n,lt=H.width===1?at&1n:bt(at,H.width);if(!Q&&M.get(H.key)===lt)continue;M.set(H.key,lt),H.width===1?tt.push(`${lt===1n?"1":"0"}${O}`):tt.push(`b${wn(lt,H.width)} ${O}`)}else{const at=m.get(H.name)??0,lt=H.width===1?at&1:at;if(!Q&&B.get(H.key)===lt)continue;B.set(H.key,lt),H.width===1?tt.push(`${lt}${O}`):tt.push(`b${As(lt,H.width)} ${O}`)}}tt.length>0&&(u.push(`#${A}`),u.push(...tt))},D=l.find(A=>/^clk/i.test(A.name)),N=l.find(A=>/^rst/i.test(A.name)),z=N?/_n(_i)?$/i.test(N.name):!0,K=()=>{for(const A of l)x.set(A.name,c.getValue(A.name));for(const A of h)x.set(`internal.${A.name}`,c.getValue(A.name))};c.hasBehavior?(c.resetInitial(),N&&c.setInput(N.name,z?0n:1n),D&&c.setInput(D.name,0n),c.evalCombinational(),K()):N&&m.set(N.name,z?0:1),_(0,!0);for(let A=0;A<e;A++){const Q=A*ie+Ms,tt=(A+1)*ie,H=A<2;if(c.hasBehavior){N&&c.setInput(N.name,H?z?0n:1n:z?1n:0n);for(const O of l)O.dir!=="in"||O===D||O===N||c.setInput(O.name,BigInt(Ze(O,A,H,a,Y)));c.evalCombinational(),D&&c.setInput(D.name,1n),c.stepRisingEdge((D==null?void 0:D.name)??"clk"),K(),_(Q),D&&c.setInput(D.name,0n),c.stepFallingEdge((D==null?void 0:D.name)??"clk"),K(),_(tt);continue}N&&m.set(N.name,H?z?0:1:z?1:0);for(const O of l)O.dir!=="in"||O===D||O===N||m.set(O.name,Ze(O,A,H,a,Y));if(D&&m.set(D.name,1),a==="mac"){const O=Ct(m.get(At(l,/^a(_i)?$/i))??0,k),at=Ct(m.get(At(l,/^x(_i)?$/i))??0,E),lt=Ct(m.get(At(l,/^b(_i)?$/i))??0,y),St=(m.get(At(l,/^valid(_i)?$/i))??0)&1;if(H)G=0,I=0,T=0,L=0,$=0;else{L=Dt(G+I,C),$=T;const F=BigInt(O)*BigInt(at),rt=Y>0?Number(F>>BigInt(Y)):Number(F);G=Ct(Dt(rt,C),C),I=Ct(Dt(lt,C),C),T=St}$t(m,l,/^y(_o)?$/i,L),$t(m,l,/^valid_o$/i,$)}else if(a==="counter"){const O=(m.get(At(l,/^en/i))??1)&1,at=((Z=l.find(St=>/^count/i.test(St.name)))==null?void 0:Z.width)??8,lt=(1<<Math.min(at,30))-1;H?(q=0,X=0):O?q===lt?(q=0,X=1):(q=q+1&lt,X=0):X=0,$t(m,l,/^count/i,q),$t(m,l,/^overflow/i,X)}else if(a==="fsm"){const O=(m.get(At(l,/^req/i))??0)&1;H?J=0:J===0?J=O?1:0:J===1?J=2:J=O?2:0,$t(m,l,/^state/i,J),$t(m,l,/^grant/i,J===1?1:0),$t(m,l,/^busy/i,J===1||J===2?1:0)}else{let O=0;for(const at of l)at.dir==="in"&&at!==D&&at!==N&&(O^=m.get(at.name)??0);for(const at of l)at.dir==="out"&&m.set(at.name,H?0:Dt(O+A,at.width))}_(Q),D&&m.set(D.name,0),_(tt)}const st=Math.max(.1,performance.now()-t);return n.push(`[SIM] Completed ${e} cycles (${e*ie} ns) in ${st.toFixed(2)} ms.`),{ok:!0,vcd:u.join(`
`)+`
`,logs:n,cycles:e,durationMs:st}}async function $s(o){if(o.defaultLang==="vhdl")return{ok:!1,output:'YoWASP Yosys in-browser synthesis supports Verilog and SystemVerilog only. Export the project ZIP and run "make synth" locally with GHDL + Yosys for VHDL synthesis.'};const i=o.files.filter(e=>e.category==="sources"&&(e.lang==="verilog"||e.lang==="systemverilog"||/\.(v|sv|vh|svh)$/i.test(e.name)));if(i.length===0)return{ok:!1,output:"No Verilog or SystemVerilog source files found under sources/ to synthesize."};try{const{runYosys:e}=await Mt(async()=>{const{runYosys:g}=await import("./bundle-CEKnJs4H.js");return{runYosys:g}},__vite__mapDeps([0,1]),import.meta.url),t={},n=[];let s=o.defaultLang==="systemverilog";for(const g of i)t[g.name]=g.content,n.push(JSON.stringify(g.name)),(g.lang==="systemverilog"||/\.svh?$/i.test(g.name))&&(s=!0);const r=s?"-sv ":"";t["run.ys"]=[`read_verilog ${r}${n.join(" ")}`,"hierarchy -auto-top","proc","opt","stat"].join(`
`)+`
`;const l=[],a=new TextDecoder,c=g=>{g&&l.push(a.decode(g,{stream:!0}))};await e(["-s","run.ys"],t,{stdout:c,stderr:c});const d=a.decode();d&&l.push(d);const h=l.join("").trim()||"Yosys synthesis completed with no output.";return{ok:!/\bERROR:/i.test(h),output:h}}catch(e){return{ok:!1,output:`Yosys synthesis failed: ${e instanceof Error?e.message:String(e)}`}}}function le(o,i){if(o==="vhdl"){const t=i.match(/\bentity\s+(\w+)\s+is\b/i);return t?t[1]:"top"}const e=i.match(/\bmodule\s+(\w+)\b/);return e?e[1]:"top"}function Ce(o,i){if(o[i]!=="(")return null;let e=0;for(let t=i;t<o.length;t++){const n=o[t];if(n==="(")e+=1;else if(n===")"&&(e-=1,e===0))return o.slice(i+1,t)}return null}function vn(o,i){const e=i.exec(o);if(!e)return null;const t=o.indexOf("(",e.index+e[0].length-1);return t===-1?null:Ce(o,t)}function Te(o,i,e){if(o.has(i))return o.get(i);if(e){const t=i.toLowerCase();for(const[n,s]of o.entries())if(n.toLowerCase()===t)return s}return null}function It(o,i,e=!0){const t=o.trim();if(!t)return null;const n=[],s=/\s*([A-Za-z_]\w*|\d+|[+\-*/()])\s*/g;let r=0,l;for(;(l=s.exec(t))!==null;){if(l.index!==r)return null;n.push(l[1]),r=s.lastIndex}if(r!==t.length||n.length===0)return null;let a=0;const c=()=>{let v=d();if(v===null)return null;for(;a<n.length&&(n[a]==="+"||n[a]==="-");){const m=n[a++],x=d();if(x===null)return null;v=m==="+"?v+x:v-x}return v},d=()=>{let v=h();if(v===null)return null;for(;a<n.length&&(n[a]==="*"||n[a]==="/");){const m=n[a++],x=h();if(x===null)return null;if(m==="/"){if(x===0)return null;v=Math.trunc(v/x)}else v=v*x}return v},h=()=>{if(a<n.length&&(n[a]==="+"||n[a]==="-")){const v=n[a++],m=h();return m===null?null:v==="-"?-m:m}return u()},u=()=>{if(a>=n.length)return null;const v=n[a++];if(v==="("){const m=c();return m===null||n[a]!==")"?null:(a+=1,m)}return/^\d+$/.test(v)?parseInt(v,10):/^[A-Za-z_]\w*$/.test(v)?Te(i,v,e):null},g=c();return g===null||a!==n.length||!Number.isFinite(g)?null:Math.trunc(g)}function ce(o,i){const e=new Map;if(o==="vhdl"){const r=i.replace(/--.*$/gm,""),l=vn(r,/\bgeneric\s*\(/i);if(l)for(const d of l.split(";")){const h=d.trim();if(!h)continue;const u=h.match(/^(\w+)\s*:\s*[^:]+:=\s*(.+)$/);if(!u)continue;const g=It(u[2],e,!0);g!==null&&(e.set(u[1],g),e.set(u[1].toLowerCase(),g))}const a=/\bconstant\s+(\w+)\s*:\s*[^:;]+:=\s*([^;]+);/gi;let c;for(;(c=a.exec(r))!==null;){const d=It(c[2],e,!0);d!==null&&(e.set(c[1],d),e.set(c[1].toLowerCase(),d))}return e}const t=i.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),n=/\b(?:parameter|localparam)\b(?:\s+(?:integer|int|logic|reg|wire|signed|unsigned))?(?:\s*\[[^\]]+\])?\s+(\w+)\s*=\s*([^,;)]+)/g;let s;for(;(s=n.exec(t))!==null;){const r=It(s[2],e,!1);r!==null&&e.set(s[1],r)}return e}function de(o,i,e){const t=[];if(o==="vhdl"){const m=i.replace(/--.*$/gm,""),x=vn(m,/\bport\s*\(/i);if(!x)return t;const S=x.split(";");for(const b of S){const w=b.trim();if(!w)continue;const p=w.match(/^([\w,\s]+)\s*:\s*(in|out|inout)\s+(.+)$/i);if(!p)continue;const k=p[1].split(",").map(T=>T.trim()).filter(Boolean),E=p[2].toLowerCase(),y=p[3];let C=1;const R=y.match(/\b(?:signed|unsigned|std_logic_vector|bit_vector)\s*\(([\s\S]+)\)/i),G=((R?R[1]:null)??y).match(/(.+?)\s+(?:downto|to)\s+(.+)/i);if(G){const T=It(G[1].replace(/^\(/,""),e,!0),L=It(G[2].replace(/\)$/,""),e,!0);T!==null&&L!==null&&(C=Math.abs(T-L)+1)}const I=/\bsigned\b/i.test(y);for(const T of k)t.push({name:T,dir:E,width:C,signed:I})}return t}const n=i.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),s=/\bmodule\s+\w+/i.exec(n);if(!s)return t;let r=s.index+s[0].length;const l=n.slice(r),a=/^\s*#\s*\(/.exec(l);if(a){const m=r+a[0].length-1,x=Ce(n,m);x!==null&&(r=m+x.length+2)}const c=n.indexOf("(",r);if(c===-1)return t;const d=Ce(n,c);if(!d)return t;const h=d.split(",");let u="in",g=1,v=!1;for(const m of h){const x=m.trim();if(!x)continue;const S=x.match(/\b(input|output|inout)\b/);S?(u=S[1]==="input"?"in":S[1]==="output"?"out":"inout",v=/\bsigned\b/.test(x)):/\bsigned\b/.test(x)&&(v=!0);const b=x.match(/\[\s*([^:\]]+)\s*:\s*([^\]]+)\s*\]/);if(b){const p=It(b[1],e,!1),k=It(b[2],e,!1);p!==null&&k!==null&&(g=Math.abs(p-k)+1)}else S&&(g=1);const w=x.match(/(\w+)\s*$/);w&&t.push({name:w[1],dir:u,width:g,signed:v})}return t}function bn(o,i){const e=new Set(i.map(t=>t.name.toLowerCase()));return e.has("a_i")&&e.has("x_i")&&e.has("y_o")?"mac":e.has("count")&&(e.has("en")||e.has("overflow"))?"counter":e.has("state")&&(e.has("req")||e.has("grant"))||/\bcase\s*\(\s*state\s*\)/i.test(o)?"fsm":"generic"}function Ze(o,i,e,t,n){if(e)return 0;const s=o.name.toLowerCase();if(/^(en|valid)/.test(s))return i%7===5?0:1;if(/^req/.test(s))return i%6>=1&&i%6<=3?1:0;if(t==="mac"&&n>0){const r=Math.pow(2,Math.min(n,48)),l=i-2,a=[Math.round(.5*r),Math.round(.75*r),Math.round(1*r),Math.round(.5*r),Math.round(-.5*r),Math.round(-.75*r),Math.round(-.25*r),Math.round(.25*r)],c=[Math.round(1*r),Math.round(.5*r),Math.round(.75*r),Math.round(-.5*r),Math.round(1*r),Math.round(.5*r),Math.round(-1*r),Math.round(.75*r)],d=[Math.round(.25*r),Math.round(.125*r),Math.round(-.25*r),Math.round(.5*r)];if(/^a(_i)?$/.test(s))return Dt(a[Math.abs(l)%a.length],o.width);if(/^x(_i)?$/.test(s))return Dt(c[Math.abs(l)%c.length],o.width);if(/^b(_i)?$/.test(s))return Dt(d[Math.abs(l)%d.length],o.width)}return/^a(_i)?$/.test(s)?i*3+2&127:/^x(_i)?$/.test(s)?i*5+1&63:/^b(_i)?$/.test(s)?i*10&255:Dt(i*7+3,o.width)}function At(o,i){var e;return((e=o.find(t=>i.test(t.name)))==null?void 0:e.name)??""}function $t(o,i,e,t){const n=At(i,e);n&&o.set(n,t)}function Dt(o,i){const e=Math.max(1,i);if(e<=30)return o&(1<<e)-1;const t=(1n<<BigInt(e))-1n;return Number(BigInt(Math.trunc(o))&t)}function Ct(o,i){const e=Math.max(1,i);if(e<=30){const l=(1<<e)-1,a=o&l,c=1<<e-1;return(a&c)!==0?a-(1<<e):a}const t=BigInt(e),n=(1n<<t)-1n,s=BigInt(Math.trunc(o))&n,r=1n<<t-1n;return Number((s&r)!==0n?s-(1n<<t):s)}function As(o,i){const e=Math.max(1,i),t=BigInt(Math.trunc(o)),n=(1n<<BigInt(e))-1n;return(t&n).toString(2).padStart(e,"0").slice(-e)}function wn(o,i){const e=Math.max(1,i),t=(1n<<BigInt(e))-1n;return(o&t).toString(2).padStart(e,"0").slice(-e)}const Qe="surfer-viewer-scoped-styles",vt=250,dt=30,_e=32,Ns=Math.round(_e*2.2),Is=4,tn=8,Qt=["hex","signed","unsigned","bin","q16","ascii","analog"],Rs={hex:"Hex",signed:"Signed",unsigned:"Unsigned",bin:"Bin",q16:"Q16",ascii:"ASCII",analog:"Analog"},Fs={hex:"HEX",signed:"SDEC",unsigned:"UDEC",bin:"BIN",q16:"Q16",ascii:"ASC",analog:"ANLG"},js=`
.sv-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  outline: none;
  background: var(--bg-primary, #ffffff);
  color: var(--text-primary, #111315);
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);
}

.sv-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 8px;
  background: var(--bg-secondary, #f5f6f8);
  border-bottom: 1px solid var(--border-strong, #b8bfc9);
  flex-shrink: 0;
}

.sv-group {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.sv-search {
  width: 132px;
  height: 23px;
  padding: 0 6px;
  font-family: inherit;
  font-size: 11px;
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
  border: 1px solid var(--border-strong, #b8bfc9);
  border-radius: 0px;
  outline: none;
}

.sv-search:focus {
  border-color: var(--accent-primary, #1d4ed8);
}

.sv-select,
.sv-btn {
  height: 23px;
  padding: 0 6px;
  font-family: inherit;
  font-size: 11px;
  line-height: 21px;
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
  border: 1px solid var(--border-strong, #b8bfc9);
  border-radius: 0px;
  cursor: pointer;
}

.sv-btn {
  appearance: none;
}

.sv-select:hover,
.sv-btn:hover:not(:disabled) {
  background: var(--bg-tertiary, #eceef2);
}

.sv-btn:disabled,
.sv-select:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.sv-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--text-secondary, #5a6270);
  white-space: nowrap;
}

.sv-status-a {
  color: var(--accent-primary, #1d4ed8);
  font-weight: 600;
}

.sv-status-b {
  color: #d97706;
  font-weight: 600;
}

.sv-status-dt {
  color: var(--text-primary, #111315);
  font-weight: 600;
}

.sv-canvas-wrap {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  overflow: auto;
  position: relative;
}

.sv-canvas {
  display: block;
  width: 100%;
  cursor: crosshair;
}
`;function Vs(){if(document.getElementById(Qe))return;const o=document.createElement("style");o.id=Qe,o.textContent=js,document.head.appendChild(o)}const en=new WeakMap;function Os(o){const i=en.get(o);if(i)return i;let e=1/0,t=-1/0;const n=new Array(o.changes.length);for(let r=0;r<o.changes.length;r++){const l=zs(o.changes[r][1],o.width);n[r]=l,l!==null&&(l<e&&(e=l),l>t&&(t=l))}!Number.isFinite(e)||!Number.isFinite(t)?(e=0,t=1):e===t&&(e-=1,t+=1);const s={parsed:n,minVal:e,maxVal:t};return en.set(o,s),s}function be(o,i){let e=0,t=o.length-1,n=0;for(;e<=t;){const s=e+t>>>1;o[s][0]<=i?(n=s,e=s+1):t=s-1}return n}class Ws{constructor(i){f(this,"container");f(this,"root");f(this,"canvasWrap");f(this,"canvas");f(this,"ctx");f(this,"searchInput");f(this,"translatorSelect");f(this,"prevEdgeBtn");f(this,"nextEdgeBtn");f(this,"dropMarkerBtn");f(this,"clearMarkersBtn");f(this,"statusEl");f(this,"data",null);f(this,"defaultTranslator","hex");f(this,"signalTranslators",new Map);f(this,"filterText","");f(this,"selectedSignalId",null);f(this,"viewStart",0);f(this,"viewEnd",100);f(this,"cursorA",null);f(this,"cursorB",null);f(this,"markers",[]);f(this,"nextMarkerId",1);f(this,"rows",[]);f(this,"isPointerDown",!1);f(this,"isPanning",!1);f(this,"dragButton",0);f(this,"dragStartX",0);f(this,"dragStartViewStart",0);f(this,"dragStartViewEnd",100);f(this,"rafId",null);f(this,"cachedPalette",null);f(this,"cachedThemeKey","");f(this,"resizeObserver");f(this,"onWheel",i=>{const e=this.canvas.getBoundingClientRect(),t=i.clientX-e.left;if(t<vt)return;i.preventDefault();const n=Math.max(1,e.width-vt),s=Math.min(1,Math.max(0,(t-vt)/n)),r=i.deltaY<0?.8:1.25;this.zoomAround(s,r)});f(this,"onContextMenu",i=>{const e=this.canvas.getBoundingClientRect();i.clientX-e.left<vt||(i.preventDefault(),this.root.focus(),this.placeCursorAtClient(i.clientX,i.clientY,!0))});f(this,"onMouseDown",i=>{this.root.focus();const e=this.canvas.getBoundingClientRect(),t=i.clientX-e.left,n=i.clientY-e.top;if(t<vt){if(i.button!==0||n<dt)return;const s=this.rows.find(l=>n>=l.yTop&&n<=l.yTop+l.height);if(!s)return;this.selectedSignalId=s.signal.id;const r=s.badgeRect;if(t>=r.x&&t<=r.x+r.w&&n>=r.y&&n<=r.y+r.h){const l=Qt.indexOf(s.translator),a=Qt[(l+1)%Qt.length];this.signalTranslators.set(s.signal.id,a)}this.updateToolbarState(),this.redraw();return}(i.button===0||i.button===1)&&(i.button===1&&i.preventDefault(),this.isPointerDown=!0,this.isPanning=i.button===1,this.dragButton=i.button,this.dragStartX=i.clientX,this.dragStartViewStart=this.viewStart,this.dragStartViewEnd=this.viewEnd,this.isPanning&&(this.canvas.style.cursor="grabbing"))});f(this,"onMouseMove",i=>{var d;if(!this.isPointerDown)return;const e=i.clientX-this.dragStartX;if(!this.isPanning&&Math.abs(e)>4&&(this.isPanning=!0,this.canvas.style.cursor="grabbing"),!this.isPanning)return;const t=this.canvas.getBoundingClientRect(),n=Math.max(1,t.width-vt),s=this.dragStartViewEnd-this.dragStartViewStart,r=-(e/n)*s,l=Math.max(((d=this.data)==null?void 0:d.endTime)??100,10);let a=this.dragStartViewStart+r,c=this.dragStartViewEnd+r;a<0&&(a=0,c=s),c>l&&(c=l,a=Math.max(0,l-s)),this.viewStart=a,this.viewEnd=c,this.scheduleRedraw()});f(this,"onMouseUp",i=>{if(!this.isPointerDown)return;const e=this.isPanning,t=this.dragButton;this.isPointerDown=!1,this.isPanning=!1,this.canvas.style.cursor="crosshair",!e&&t===0&&this.placeCursorAtClient(i.clientX,i.clientY,i.shiftKey)});f(this,"onKeyDown",i=>{const e=document.activeElement;e===this.searchInput||e===this.translatorSelect||(e==null?void 0:e.tagName)==="INPUT"||(e==null?void 0:e.tagName)==="SELECT"||(e==null?void 0:e.tagName)==="TEXTAREA"||(i.key==="+"||i.key==="="?(i.preventDefault(),this.zoomIn()):i.key==="-"||i.key==="_"?(i.preventDefault(),this.zoomOut()):i.key==="f"||i.key==="F"?(i.preventDefault(),this.zoomFit()):i.key==="["?(i.preventDefault(),this.jumpEdge(-1)):i.key==="]"?(i.preventDefault(),this.jumpEdge(1)):(i.key==="m"||i.key==="M")&&(i.preventDefault(),this.dropMarker()))});Vs(),this.container=i,this.root=document.createElement("div"),this.root.className="sv-root",this.root.tabIndex=0;const e=document.createElement("div");e.className="sv-toolbar";const t=document.createElement("div");t.className="sv-group",this.searchInput=document.createElement("input"),this.searchInput.type="text",this.searchInput.className="sv-search",this.searchInput.placeholder="Filter signals...",this.searchInput.setAttribute("aria-label","Filter signals by name"),this.searchInput.addEventListener("input",()=>{if(this.filterText=this.searchInput.value.trim().toLowerCase(),this.data&&this.data.signals.length>0){const s=this.data.signals.filter(r=>!this.filterText||r.name.toLowerCase().includes(this.filterText));s.length>0&&!s.some(r=>r.id===this.selectedSignalId)&&(this.selectedSignalId=s[0].id,this.translatorSelect.value=this.getTranslator(s[0]))}this.redraw()}),this.translatorSelect=document.createElement("select"),this.translatorSelect.className="sv-select",this.translatorSelect.title="Translator for selected signal",this.translatorSelect.setAttribute("aria-label","Signal translator");for(const s of Qt){const r=document.createElement("option");r.value=s,r.textContent=Rs[s],this.translatorSelect.appendChild(r)}this.translatorSelect.addEventListener("change",()=>{if(!this.selectedSignalId)return;const s=this.translatorSelect.value;this.signalTranslators.set(this.selectedSignalId,s),this.redraw()}),this.prevEdgeBtn=document.createElement("button"),this.prevEdgeBtn.type="button",this.prevEdgeBtn.className="sv-btn",this.prevEdgeBtn.textContent="[",this.prevEdgeBtn.title="Previous Edge ([)",this.prevEdgeBtn.addEventListener("click",()=>this.jumpEdge(-1)),this.nextEdgeBtn=document.createElement("button"),this.nextEdgeBtn.type="button",this.nextEdgeBtn.className="sv-btn",this.nextEdgeBtn.textContent="]",this.nextEdgeBtn.title="Next Edge (])",this.nextEdgeBtn.addEventListener("click",()=>this.jumpEdge(1)),this.dropMarkerBtn=document.createElement("button"),this.dropMarkerBtn.type="button",this.dropMarkerBtn.className="sv-btn",this.dropMarkerBtn.textContent="M",this.dropMarkerBtn.title="Drop Marker at Cursor A (M)",this.dropMarkerBtn.addEventListener("click",()=>this.dropMarker()),this.clearMarkersBtn=document.createElement("button"),this.clearMarkersBtn.type="button",this.clearMarkersBtn.className="sv-btn",this.clearMarkersBtn.textContent="Clear",this.clearMarkersBtn.title="Clear all markers",this.clearMarkersBtn.addEventListener("click",()=>this.clearMarkers()),t.append(this.searchInput,this.translatorSelect,this.prevEdgeBtn,this.nextEdgeBtn,this.dropMarkerBtn,this.clearMarkersBtn),this.statusEl=document.createElement("div"),this.statusEl.className="sv-status",e.append(t,this.statusEl),this.canvasWrap=document.createElement("div"),this.canvasWrap.className="sv-canvas-wrap",this.canvas=document.createElement("canvas"),this.canvas.className="sv-canvas",this.canvasWrap.appendChild(this.canvas),this.root.append(e,this.canvasWrap),this.container.appendChild(this.root);const n=this.canvas.getContext("2d");if(!n)throw new Error("Failed to acquire 2D canvas context for SurferWaveformViewer.");this.ctx=n,this.canvas.addEventListener("wheel",this.onWheel,{passive:!1}),this.canvas.addEventListener("mousedown",this.onMouseDown),this.canvas.addEventListener("contextmenu",this.onContextMenu),window.addEventListener("mousemove",this.onMouseMove),window.addEventListener("mouseup",this.onMouseUp),this.root.addEventListener("keydown",this.onKeyDown),this.resizeObserver=new ResizeObserver(()=>{this.redraw()}),this.resizeObserver.observe(this.canvasWrap),this.updateToolbarState(),this.updateStatusReadout()}getViewState(){var t;const i=((t=this.data)==null?void 0:t.signals.find(n=>n.id===this.selectedSignalId))??null,e=[];if(this.data)for(const n of this.data.signals){const s=this.signalTranslators.get(n.id);s&&e.push([n.name,s])}return{cursorA:this.cursorA,cursorB:this.cursorB,markers:this.markers.map(n=>({id:n.id,time:n.time})),nextMarkerId:this.nextMarkerId,viewStart:this.viewStart,viewEnd:this.viewEnd,selectedSignalName:i?i.name:null,filterText:this.filterText,signalTranslatorsByName:e}}restoreViewState(i){var s,r;const e=Math.max(((s=this.data)==null?void 0:s.endTime)??100,10),t=((r=this.data)==null?void 0:r.endTime)??0;if(this.cursorA=i.cursorA!==null?Math.min(Math.max(0,i.cursorA),t):null,this.cursorB=i.cursorB!==null?Math.min(Math.max(0,i.cursorB),t):null,this.markers=i.markers.filter(l=>Number.isFinite(l.time)).map(l=>({id:l.id,time:Math.min(Math.max(0,l.time),t)})),this.nextMarkerId=Math.max(i.nextMarkerId,this.markers.reduce((l,a)=>Math.max(l,a.id+1),1)),this.filterText=i.filterText,this.searchInput.value=i.filterText,this.signalTranslators.clear(),this.data&&this.data.signals.length>0){const l=new Map(i.signalTranslatorsByName);for(const c of this.data.signals){const d=l.get(c.name);d&&this.signalTranslators.set(c.id,d)}const a=i.selectedSignalName?this.data.signals.find(c=>c.name===i.selectedSignalName):void 0;a?this.selectedSignalId=a.id:this.data.signals.some(c=>c.id===this.selectedSignalId)||(this.selectedSignalId=this.data.signals[0].id)}else this.selectedSignalId=null;const n=i.viewEnd-i.viewStart;if(n>0&&Number.isFinite(i.viewStart)&&Number.isFinite(i.viewEnd)){const l=Math.min(e,Math.max(2,n));let a=Math.max(0,i.viewStart),c=a+l;c>e&&(c=e,a=Math.max(0,e-l)),this.viewStart=a,this.viewEnd=c}else this.viewStart=0,this.viewEnd=e;this.updateToolbarState(),this.updateStatusReadout(),this.redraw()}setData(i,e=!1){if(e&&this.data!==null&&this.data.signals.length>0&&i.signals.length>0){const n=this.getViewState();this.data=i,this.restoreViewState(n);return}this.data=i,this.markers=[],this.nextMarkerId=1,this.cursorA=0,this.cursorB=null,i.signals.length>0?i.signals.some(s=>s.id===this.selectedSignalId)||(this.selectedSignalId=i.signals[0].id):this.selectedSignalId=null,this.updateToolbarState(),this.updateStatusReadout(),this.zoomFit()}setRadix(i){this.defaultTranslator=i==="dec"?"unsigned":i==="bin"?"bin":"hex",this.updateToolbarState(),this.redraw()}zoomIn(){this.zoomAround(.5,.7)}zoomOut(){this.zoomAround(.5,1/.7)}zoomFit(){var e;const i=Math.max(((e=this.data)==null?void 0:e.endTime)??100,10);this.viewStart=0,this.viewEnd=i,this.redraw()}redraw(){const i=this.canvasWrap.getBoundingClientRect();if(i.width<=0||i.height<=0)return;this.rows=this.computeRowLayouts();const e=this.rows.length>0?this.rows[this.rows.length-1].yTop+this.rows[this.rows.length-1].height:dt+_e,t=Math.max(1,Math.floor(i.width)),n=Math.max(Math.floor(i.height),e+12),s=window.devicePixelRatio||1,r=Math.floor(t*s),l=Math.floor(n*s);(this.canvas.width!==r||this.canvas.height!==l)&&(this.canvas.width=r,this.canvas.height=l,this.canvas.style.height=`${n}px`);const a=this.ctx;a.save(),a.scale(s,s);const c=this.readPalette();if(a.fillStyle=c.bgPrimary,a.fillRect(0,0,t,n),!this.data||this.data.signals.length===0){a.fillStyle=c.textSecondary,a.font=`12px ${c.fontMono}`,a.textAlign="center",a.textBaseline="middle",a.fillText("No waveform data. Run simulation to populate traces.",t/2,n/2),a.restore();return}const d=vt,h=Math.max(1,t-d),u=Math.max(1e-6,this.viewEnd-this.viewStart),g=w=>d+(w-this.viewStart)/u*h;a.fillStyle=c.bgSecondary,a.fillRect(0,0,t,dt),a.fillRect(0,dt,vt,n-dt);for(let w=0;w<this.rows.length;w++){const p=this.rows[w];p.signal.id===this.selectedSignalId?(a.fillStyle=c.rowSelected,a.fillRect(0,p.yTop,t,p.height)):w%2===1&&(a.fillStyle=c.bgTertiary,a.fillRect(d,p.yTop,h,p.height)),a.strokeStyle=c.borderSubtle,a.lineWidth=1,a.beginPath(),a.moveTo(0,p.yTop+p.height+.5),a.lineTo(t,p.yTop+p.height+.5),a.stroke()}const v=qs(u,h),m=Math.ceil(this.viewStart/v)*v,x=Math.max(e,dt);a.font=`10.5px ${c.fontMono}`,a.textBaseline="middle",a.textAlign="left";for(let w=m;w<=this.viewEnd+v*.001;w+=v){const p=Math.round(g(w))+.5;p<d||p>t||(a.strokeStyle=c.borderSubtle,a.lineWidth=1,a.beginPath(),a.moveTo(p,dt),a.lineTo(p,x),a.stroke(),a.strokeStyle=c.borderStrong,a.beginPath(),a.moveTo(p,dt-6),a.lineTo(p,dt),a.stroke(),a.fillStyle=c.textSecondary,a.fillText(te(w),p+3,dt/2))}if(this.cursorA!==null&&this.cursorB!==null){const w=Math.max(d,Math.min(t,g(this.cursorA))),p=Math.max(d,Math.min(t,g(this.cursorB))),k=Math.min(w,p),E=Math.abs(p-w);E>.5&&(a.fillStyle=c.spanFill,a.fillRect(k,dt,E,x-dt))}a.save(),a.beginPath(),a.rect(d,dt,h,n-dt),a.clip();for(const w of this.rows){const p=c.traceColors[w.colorIndex%c.traceColors.length];w.translator==="analog"?this.drawAnalogTrace(a,w,g,p,c):w.signal.width<=1?this.drawSingleBitTrace(a,w,g,p,c):this.drawBusTrace(a,w,g,p,c)}a.restore(),a.fillStyle=c.textSecondary,a.font=`600 10.5px ${c.fontMono}`,a.textAlign="left",a.textBaseline="middle";const S=this.data.timescale||"1ns";a.fillText(`SIGNALS (${S})`,10,dt/2);const b=this.cursorA??this.data.endTime;for(const w of this.rows){const p=w.signal,k=p.id===this.selectedSignalId,E=w.yTop+w.height/2,y=c.traceColors[w.colorIndex%c.traceColors.length];a.fillStyle=k?c.accent:y,a.fillRect(0,w.yTop,k?3:2,w.height);const C=p.width>1?`[${p.width-1}:0]`:"",R=`${p.name}${C}`,G=`${p.name.includes(".")?p.name.slice(p.name.lastIndexOf(".")+1):p.name}${C}`;a.fillStyle=c.textPrimary,a.font=`${k?"600":"500"} 11px ${c.fontMono}`,a.textAlign="left",a.textBaseline="middle";const I=a.measureText(R).width<=126?R:G;a.fillText(we(a,I,126),8,E);const T=Fs[w.translator],{x:L,y:$,w:q,h:X}=w.badgeRect;a.fillStyle=c.bgPrimary,a.fillRect(L,$,q,X),a.strokeStyle=c.borderStrong,a.lineWidth=1,a.strokeRect(L+.5,$+.5,q-1,X-1),a.fillStyle=c.textSecondary,a.font=`600 9px ${c.fontMono}`,a.textAlign="center",a.textBaseline="middle",a.fillText(T,L+q/2,$+X/2+.5);const J=Hs(p,b),M=nn(J,p.width,w.translator);a.fillStyle=/[x]/i.test(J)?c.traceX:/[z]/i.test(J)?c.traceZ:y,a.font=`11px ${c.fontMono}`,a.textAlign="right",a.textBaseline="middle",a.fillText(we(a,M,64),vt-8,E)}this.rows.length===0&&(a.fillStyle=c.textSecondary,a.font=`11.5px ${c.fontMono}`,a.textAlign="center",a.textBaseline="middle",a.fillText("No signals match filter.",t/2,dt+40)),a.strokeStyle=c.borderStrong,a.lineWidth=1,a.beginPath(),a.moveTo(0,dt+.5),a.lineTo(t,dt+.5),a.moveTo(vt+.5,0),a.lineTo(vt+.5,n),a.stroke();for(const w of this.markers){if(w.time<this.viewStart||w.time>this.viewEnd)continue;const p=Math.round(g(w.time))+.5;if(p<d||p>t)continue;a.strokeStyle=c.markerColor,a.lineWidth=1,a.setLineDash([4,3]),a.beginPath(),a.moveTo(p,dt),a.lineTo(p,x),a.stroke(),a.setLineDash([]);const k=`M${w.id}`;a.font=`600 9.5px ${c.fontMono}`;const E=Math.ceil(a.measureText(k).width)+8,y=Math.min(Math.max(d+1,p-E/2),t-E-1);a.fillStyle=c.markerColor,a.fillRect(y,2,E,14),a.fillStyle="#ffffff",a.textAlign="center",a.textBaseline="middle",a.fillText(k,y+E/2,9)}this.cursorB!==null&&this.cursorB>=this.viewStart&&this.cursorB<=this.viewEnd&&this.drawCursorLine(a,g(this.cursorB),"B",c.cursorB,d,t,x,c),this.cursorA!==null&&this.cursorA>=this.viewStart&&this.cursorA<=this.viewEnd&&this.drawCursorLine(a,g(this.cursorA),"A",c.cursorA,d,t,x,c),a.restore()}scheduleRedraw(){this.rafId===null&&(this.rafId=requestAnimationFrame(()=>{this.rafId=null,this.redraw()}))}destroy(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeObserver.disconnect(),this.canvas.removeEventListener("wheel",this.onWheel),this.canvas.removeEventListener("mousedown",this.onMouseDown),this.canvas.removeEventListener("contextmenu",this.onContextMenu),window.removeEventListener("mousemove",this.onMouseMove),window.removeEventListener("mouseup",this.onMouseUp),this.root.removeEventListener("keydown",this.onKeyDown),this.root.remove()}getTranslator(i){return this.signalTranslators.get(i.id)??this.defaultTranslator}computeRowLayouts(){if(!this.data)return[];const i=[];let e=dt;const t=36,n=16,s=138;for(let r=0;r<this.data.signals.length;r++){const l=this.data.signals[r];if(this.filterText&&!l.name.toLowerCase().includes(this.filterText))continue;const a=this.getTranslator(l),c=a==="analog"?Ns:_e,d=Math.round(e+(c-n)/2);i.push({signal:l,yTop:e,height:c,translator:a,colorIndex:r,badgeRect:{x:s,y:d,w:t,h:n}}),e+=c}return i}drawCursorLine(i,e,t,n,s,r,l,a){const c=Math.round(e)+.5;if(c<s||c>r)return;i.strokeStyle=n,i.lineWidth=1.5,i.beginPath(),i.moveTo(c,dt),i.lineTo(c,l),i.stroke(),i.font=`700 10px ${a.fontMono}`;const d=Math.ceil(i.measureText(t).width)+10,h=Math.min(Math.max(s+1,c-d/2),r-d-1);i.fillStyle=n,i.fillRect(h,dt-15,d,15),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.fillText(t,h+d/2,dt-7.5)}drawSingleBitTrace(i,e,t,n,s){var u;const r=e.signal.changes;if(r.length===0)return;const l=e.yTop+7,a=e.yTop+e.height-7,c=(l+a)/2,d=Math.max(((u=this.data)==null?void 0:u.endTime)??this.viewEnd,this.viewEnd);i.lineWidth=1.6;const h=be(r,this.viewStart);for(let g=h;g<r.length;g++){const[v,m]=r[g];if(v>this.viewEnd)break;const x=g+1<r.length?r[g+1][0]:d;if(x<this.viewStart)continue;const S=t(v),b=t(x),w=m.toLowerCase(),p=w==="x",k=w==="z",E=p||k?c:w==="1"?l:a;if(i.strokeStyle=p?s.traceX:k?s.traceZ:n,i.beginPath(),i.moveTo(S,E),i.lineTo(b,E),i.stroke(),g+1<r.length){const y=r[g+1][1].toLowerCase(),C=y==="x"||y==="z"?c:y==="1"?l:a;C!==E&&(i.beginPath(),i.moveTo(b,E),i.lineTo(b,C),i.stroke())}}}drawBusTrace(i,e,t,n,s){var u;const r=e.signal.changes;if(r.length===0)return;const l=e.yTop+6,a=e.yTop+e.height-6,c=(l+a)/2,d=Math.max(((u=this.data)==null?void 0:u.endTime)??this.viewEnd,this.viewEnd);i.lineWidth=1.3,i.font=`10.5px ${s.fontMono}`,i.textAlign="center",i.textBaseline="middle";const h=be(r,this.viewStart);for(let g=h;g<r.length;g++){const[v,m]=r[g];if(v>this.viewEnd)break;const x=g+1<r.length?r[g+1][0]:d;if(x<this.viewStart)continue;const S=t(v),b=t(x),w=b-S,p=Math.min(Is,Math.max(0,w/2)),k=/x/i.test(m),E=!k&&/z/i.test(m),y=k?s.traceX:E?s.traceZ:n;i.fillStyle=Xs(y,.12),i.strokeStyle=y,i.beginPath(),i.moveTo(S,c),i.lineTo(S+p,l),i.lineTo(b-p,l),i.lineTo(b,c),i.lineTo(b-p,a),i.lineTo(S+p,a),i.closePath(),i.fill(),i.stroke();const C=w-p*2-4;if(C>18){const R=nn(m,e.signal.width,e.translator);i.fillStyle=s.textPrimary,i.fillText(we(i,R,C),(S+b)/2,c)}}}drawAnalogTrace(i,e,t,n,s){var b;const r=e.signal.changes;if(r.length===0)return;const l=8,a=8,c=e.yTop+l,d=e.yTop+e.height-a,h=Math.max(1,d-c),u=Math.max(((b=this.data)==null?void 0:b.endTime)??this.viewEnd,this.viewEnd),{parsed:g,minVal:v,maxVal:m}=Os(e.signal),x=w=>{const p=(w-v)/(m-v);return d-p*h};if(v<0&&m>0){const w=Math.round(x(0))+.5;i.strokeStyle=s.borderSubtle,i.lineWidth=1,i.setLineDash([2,2]),i.beginPath(),i.moveTo(vt,w),i.lineTo(t(u),w),i.stroke(),i.setLineDash([])}i.lineWidth=1.6;const S=be(r,this.viewStart);for(let w=S;w<r.length;w++){const[p,k]=r[w];if(p>this.viewEnd)break;const E=w+1<r.length?r[w+1][0]:u;if(E<this.viewStart)continue;const y=t(p),C=t(E),R=g[w];if(R===null){const G=(c+d)/2;i.strokeStyle=/x/i.test(k)?s.traceX:s.traceZ,i.beginPath(),i.moveTo(y,G),i.lineTo(C,G),i.stroke();continue}const Y=x(R);if(i.strokeStyle=n,i.beginPath(),i.moveTo(y,Y),i.lineTo(C,Y),i.stroke(),w+1<r.length&&g[w+1]!==null){const G=x(g[w+1]);G!==Y&&(i.beginPath(),i.moveTo(C,Y),i.lineTo(C,G),i.stroke())}}i.font=`9.5px ${s.fontMono}`,i.textAlign="left",i.fillStyle=s.textSecondary,i.textBaseline="top",i.fillText(sn(m),vt+4,e.yTop+2),i.textBaseline="bottom",i.fillText(sn(v),vt+4,e.yTop+e.height-2)}jumpEdge(i){if(!this.data||!this.selectedSignalId)return;const e=this.data.signals.find(a=>a.id===this.selectedSignalId);if(!e||e.changes.length===0)return;const t=this.cursorA??0,n=1e-6;let s=null;if(i>0){for(const[a]of e.changes)if(a>t+n){s=a;break}}else for(let a=e.changes.length-1;a>=0;a--)if(e.changes[a][0]<t-n){s=e.changes[a][0];break}if(s===null)return;this.cursorA=s;const r=this.viewEnd-this.viewStart,l=Math.max(this.data.endTime,10);if(s<this.viewStart||s>this.viewEnd){let a=s-r/2,c=a+r;a<0&&(a=0,c=Math.min(l,r)),c>l&&(c=l,a=Math.max(0,l-r)),this.viewStart=a,this.viewEnd=c}this.updateStatusReadout(),this.redraw()}dropMarker(){!this.data||this.cursorA===null||(this.markers.push({id:this.nextMarkerId++,time:this.cursorA}),this.updateToolbarState(),this.redraw())}clearMarkers(){this.markers=[],this.nextMarkerId=1,this.updateToolbarState(),this.redraw()}updateToolbarState(){var t;const i=!!(this.data&&this.data.signals.length>0),e=((t=this.data)==null?void 0:t.signals.find(n=>n.id===this.selectedSignalId))??null;this.translatorSelect.disabled=!e,e&&(this.translatorSelect.value=this.getTranslator(e)),this.prevEdgeBtn.disabled=!e,this.nextEdgeBtn.disabled=!e,this.dropMarkerBtn.disabled=!i||this.cursorA===null,this.clearMarkersBtn.disabled=this.markers.length===0}updateStatusReadout(){var d;const i=((d=this.data)==null?void 0:d.timescale)||"1ns",e=Gs(i),t=this.cursorA!==null?`${te(this.cursorA)}${e}`:"--",n=this.cursorB!==null?`${te(this.cursorB)}${e}`:"--";let s="--",r="";if(this.cursorA!==null&&this.cursorB!==null){const h=this.cursorB-this.cursorA;if(s=`${te(h)}${e}`,Math.abs(h)>0){const u=Ys(Math.abs(h),i);u&&(r=` (${u})`)}}this.statusEl.innerHTML="";const l=document.createElement("span");l.className="sv-status-a",l.textContent=`A: ${t}`;const a=document.createElement("span");a.className="sv-status-b",a.textContent=`B: ${n}`;const c=document.createElement("span");c.className="sv-status-dt",c.textContent=`dT: ${s}${r}`,this.statusEl.append(l,a,c)}zoomAround(i,e){var c;const t=Math.max(((c=this.data)==null?void 0:c.endTime)??100,10),n=this.viewEnd-this.viewStart,s=Math.min(t,Math.max(2,n*e));let l=this.viewStart+i*n-i*s,a=l+s;l<0&&(l=0,a=s),a>t&&(a=t,l=Math.max(0,t-s)),this.viewStart=l,this.viewEnd=a,this.redraw()}snapTimeToRowEdge(i,e,t){const n=this.rows.find(c=>e>=c.yTop&&e<=c.yTop+c.height);if(!n||n.signal.changes.length===0)return i;const s=Math.max(1e-6,this.viewEnd-this.viewStart),r=t/s;let l=i,a=tn+1;for(const[c]of n.signal.changes){const d=Math.abs(c-i)*r;d<=tn&&d<a&&(a=d,l=c)}return l}placeCursorAtClient(i,e,t){if(!this.data)return;const n=this.canvas.getBoundingClientRect(),s=i-n.left,r=e-n.top;if(s<vt)return;const l=Math.max(1,n.width-vt),a=Math.min(1,Math.max(0,(s-vt)/l)),c=this.viewStart+a*(this.viewEnd-this.viewStart),d=this.snapTimeToRowEdge(c,r,l);t?this.cursorB=d:this.cursorA=d,this.updateToolbarState(),this.updateStatusReadout(),this.redraw()}readPalette(){const i=`${document.documentElement.getAttribute("data-theme")??""}|${document.documentElement.className}`;if(this.cachedPalette&&this.cachedThemeKey===i)return this.cachedPalette;const e=getComputedStyle(this.container),t=(s,r)=>e.getPropertyValue(s).trim()||r,n=document.documentElement.getAttribute("data-theme")==="dark"||document.documentElement.classList.contains("dark");return this.cachedThemeKey=i,this.cachedPalette={bgPrimary:t("--bg-primary",n?"#0f1115":"#ffffff"),bgSecondary:t("--bg-secondary",n?"#161920":"#f5f6f8"),bgTertiary:t("--bg-tertiary",n?"#1c2029":"#fafafa"),rowSelected:n?"rgba(96, 165, 250, 0.14)":"rgba(29, 78, 216, 0.08)",textPrimary:t("--text-primary",n?"#e6e8ec":"#111315"),textSecondary:t("--text-secondary",n?"#9aa2b1":"#5a6270"),borderSubtle:t("--border-subtle",n?"#262b36":"#e2e5ea"),borderStrong:t("--border-strong",n?"#3a4152":"#b8bfc9"),accent:t("--accent-primary",n?"#60a5fa":"#1d4ed8"),cursorA:n?"#60a5fa":"#1d4ed8",cursorB:n?"#fbbf24":"#d97706",spanFill:n?"rgba(96, 165, 250, 0.12)":"rgba(29, 78, 216, 0.09)",markerColor:n?"#c084fc":"#7c3aed",traceX:n?"#f87171":"#dc2626",traceZ:n?"#fbbf24":"#d97706",traceColors:n?["#34d399","#60a5fa","#a78bfa","#38bdf8","#fb923c","#f472b6","#2dd4bf","#a3e635"]:["#0f766e","#1d4ed8","#6d28d9","#0369a1","#c2410c","#be185d","#047857","#4d7c0f"],fontMono:t("--font-mono","ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace")},this.cachedPalette}}function Hs(o,i){const e=o.changes;if(e.length===0)return"x";let t=0,n=e.length-1,s=-1;for(;t<=n;){const r=t+n>>1;e[r][0]<=i?(s=r,t=r+1):n=r-1}return s>=0?e[s][1]:"x"}function yn(o){if(!o||/[^01]/.test(o))return null;try{return BigInt(`0b${o}`)}catch{return null}}function oe(o,i){const e=yn(o);if(e===null)return null;const t=o.padStart(i,"0");return i>1&&t[0]==="1"?e-(1n<<BigInt(i)):e}function zs(o,i){if(/[xz]/i.test(o))return null;if(i<=1)return o==="1"?1:o==="0"?0:null;const e=oe(o,i);return e!==null?Number(e):null}function nn(o,i,e){if(i<=1||/[xz]/i.test(o))return o;const t=yn(o);if(t===null)return o;switch(e){case"bin":return`0b${o.padStart(i,"0")}`;case"unsigned":return t.toString(10);case"signed":{const n=oe(o,i);return n!==null?n.toString(10):o}case"q16":{const n=oe(o,i);return n===null?o:(Number(n)/65536).toFixed(4)}case"ascii":{const n=o.padStart(Math.ceil(o.length/8)*8,"0");let s="";for(let r=0;r<n.length;r+=8){const l=parseInt(n.slice(r,r+8),2);s+=l>=32&&l<=126?String.fromCharCode(l):"."}return`'${s}'`}case"analog":{const n=oe(o,i);return n!==null?n.toString(10):o}case"hex":default:{const n=Math.ceil(i/4);return`0x${t.toString(16).toUpperCase().padStart(n,"0")}`}}}function Gs(o){const i=o.trim().match(/(fs|ps|ns|us|ms|s)$/i);return i?i[1]:""}function Us(o){const i=o.trim().match(/^(\d+(?:\.\d+)?)\s*(fs|ps|ns|us|ms|s)$/i);if(!i)return 1e-9;const e=parseFloat(i[1])||1,t=i[2].toLowerCase();return e*({fs:1e-15,ps:1e-12,ns:1e-9,us:1e-6,ms:.001,s:1}[t]??1e-9)}function Ys(o,i){const e=o*Us(i);if(e<=0||!Number.isFinite(e))return"";const t=1/e;return t>=1e9?`${(t/1e9).toFixed(2)} GHz`:t>=1e6?`${(t/1e6).toFixed(2)} MHz`:t>=1e3?`${(t/1e3).toFixed(2)} kHz`:`${t.toFixed(2)} Hz`}function qs(o,i){const e=Math.max(2,Math.floor(i/85)),t=o/e,n=Math.pow(10,Math.floor(Math.log10(t))),s=t/n;return s<=1?n:s<=2?2*n:s<=5?5*n:10*n}function te(o){return Number.isInteger(o)?`${o}`:o.toFixed(1)}function sn(o){return Math.abs(o)>=1e6||Math.abs(o)>0&&Math.abs(o)<.01?o.toExponential(1):Number.isInteger(o)?`${o}`:o.toFixed(2)}function we(o,i,e){if(o.measureText(i).width<=e)return i;let t=i;for(;t.length>1&&o.measureText(t+"...").width>e;)t=t.slice(0,-1);return t+"..."}function Xs(o,i){const e=o.replace("#","");if(e.length!==6)return`rgba(96, 165, 250, ${i})`;const t=parseInt(e.slice(0,2),16),n=parseInt(e.slice(2,4),16),s=parseInt(e.slice(4,6),16);return`rgba(${t}, ${n}, ${s}, ${i})`}const Js=["vunit","vhdl","systemverilog","verilog","cocotb","pytest"],Ks={vunit:"VUnit (VHDL)",vhdl:"VHDL (GHDL / NVC)",systemverilog:"SystemVerilog",verilog:"Verilog",cocotb:"Cocotb (Python)",pytest:"Python (pytest)"};function Rt(o,i){let e=1;for(let t=0;t<i&&t<o.length;t++)o.charCodeAt(t)===10&&(e+=1);return e}function Zs(o){return o.replace(/--[^\r\n]*/g,i=>" ".repeat(i.length))}function Qs(o){return o.replace(/\/\*[\s\S]*?\*\//g,i=>i.replace(/[^\r\n]/g," ")).replace(/\/\/[^\r\n]*/g,i=>" ".repeat(i.length))}function ti(o){return o.replace(/#[^\r\n]*/g,i=>" ".repeat(i.length))}function Jt(o,i,e){if(!e.has(o))return e.add(o),o;const t=`${o}:L${i}`;return e.add(t),t}function ei(o){const i=Zs(o.content),e=`${o.category}/${o.name}`;if(/\bvunit_lib\b/i.test(i)||/\btest_runner_setup\b/i.test(i)||/\brunner_cfg\b/i.test(i)){const a=[],c=new Set,d=/\brun\s*\(\s*"([^"]+)"\s*\)/gi;let h;for(;(h=d.exec(i))!==null;){const v=h[1].trim();!v||c.has(v)||(c.add(v),a.push({id:`vunit:${o.id}:${v}`,name:v,simulator:"vunit",fileId:o.id,filePath:e,line:Rt(i,h.index)}))}if(a.length>0)return a;const u=/\bentity\s+(\w+)\s+is\b/i.exec(i),g=u?u[1]:o.name.replace(/\.[^.]+$/,"");return[{id:`vunit:${o.id}:${g}`,name:g,simulator:"vunit",fileId:o.id,filePath:e,line:u?Rt(i,u.index):1}]}const n=[],s=new Set,r=/\bentity\s+(\w+)\s+is\b/gi;let l;for(;(l=r.exec(i))!==null;){const a=l[1],c=Rt(i,l.index);n.push({id:Jt(`vhdl:${o.id}:${a}`,c,s),name:a,simulator:"vhdl",fileId:o.id,filePath:e,line:c})}return n.length===0&&o.content.trim().length>0&&n.push({id:`vhdl:${o.id}:${o.name}`,name:o.name.replace(/\.[^.]+$/,""),simulator:"vhdl",fileId:o.id,filePath:e,line:1}),n}function on(o,i){const e=Qs(o.content),t=`${o.category}/${o.name}`,n=[],s=new Set,r=/\btask\s+(?:automatic\s+)?(test_\w+)\b/g;let l;for(;(l=r.exec(e))!==null;){const d=Rt(e,l.index);n.push({id:Jt(`${i}:${o.id}:${l[1]}`,d,s),name:l[1],simulator:i,fileId:o.id,filePath:t,line:d})}if(n.length>0)return n;const a=/\bmodule\s+(\w+)\b/g;let c;for(;(c=a.exec(e))!==null;){const d=Rt(e,c.index);n.push({id:Jt(`${i}:${o.id}:${c[1]}`,d,s),name:c[1],simulator:i,fileId:o.id,filePath:t,line:d})}return n.length===0&&o.content.trim().length>0&&n.push({id:`${i}:${o.id}:${o.name}`,name:o.name.replace(/\.[^.]+$/,""),simulator:i,fileId:o.id,filePath:t,line:1}),n}function ni(o){const i=ti(o.content),e=`${o.category}/${o.name}`,t=[],n=new Set,s=/\bfrom\s+vunit\b|\bimport\s+vunit\b|\bVUnit\.from_argv\b/.test(i),r=/@cocotb\.test(?:\s*\([^)]*\))?[\t \r\n]+(?:async\s+)?def\s+(\w+)\s*\(/g;let l;for(;(l=r.exec(i))!==null;){const d=Rt(i,l.index);t.push({id:Jt(`cocotb:${o.id}:${l[1]}`,d,n),name:l[1],simulator:"cocotb",fileId:o.id,filePath:e,line:d})}if(t.length>0)return t;if(s)return[];const a=/^[ \t]*(?:async\s+)?def\s+(test_\w+)\s*\(/gm;let c;for(;(c=a.exec(i))!==null;){if(c[1]==="test_runner"&&/\bcocotb\b/.test(i))continue;const d=Rt(i,c.index);t.push({id:Jt(`pytest:${o.id}:${c[1]}`,d,n),name:c[1],simulator:"pytest",fileId:o.id,filePath:e,line:d})}return t}function Ot(o){const i=new Map;for(const t of o.files){if(t.category!=="tests")continue;let n=[];const s=t.name.toLowerCase();t.lang==="vhdl"||s.endsWith(".vhd")||s.endsWith(".vhdl")?n=ei(t):t.lang==="systemverilog"||s.endsWith(".sv")||s.endsWith(".svh")?n=on(t,"systemverilog"):t.lang==="verilog"||s.endsWith(".v")||s.endsWith(".vh")?n=on(t,"verilog"):(t.lang==="python"||s.endsWith(".py"))&&(n=ni(t));for(const r of n){const l=i.get(r.simulator)??[];l.push(r),i.set(r.simulator,l)}}const e=[];for(const t of Js){const n=i.get(t);n&&n.length>0&&e.push({simulator:t,label:Ks[t],tests:n})}return e}const si={verilog:0,systemverilog:1,vhdl:2},ye=16*1024*1024,ii=new TextEncoder,oi=new TextDecoder;class ri{constructor(){f(this,"exports",null);f(this,"wasmReady",!1)}async init(i){var e;try{const t=await fetch(i);if(!t.ok)throw new Error(`HTTP ${t.status} fetching ${i}`);let n;if(typeof WebAssembly.instantiateStreaming=="function")try{n=(await WebAssembly.instantiateStreaming(t.clone(),{})).instance}catch{const r=await t.arrayBuffer();n=(await WebAssembly.instantiate(r,{})).instance}else{const r=await t.arrayBuffer();n=(await WebAssembly.instantiate(r,{})).instance}const s=n.exports;if(!s.memory||typeof s.blood_alloc!="function"||typeof s.blood_free!="function"||typeof s.parse_vcd!="function"||typeof s.lint_hdl!="function")throw new Error("WASM module missing required Blood exports");return(e=s.__wasm_call_ctors)==null||e.call(s),this.exports=s,this.wasmReady=!0,!0}catch(t){return console.warn("[WasmBridge] Failed to initialize hdl_core.wasm, falling back to JS:",t),this.exports=null,this.wasmReady=!1,!1}}isWasmActive(){return this.wasmReady&&this.exports!==null}parseVcd(i){if(this.wasmReady&&this.exports)try{const e=this.callWithRetry(i,(t,n,s,r,l)=>t.parse_vcd(n,s,r,l));return JSON.parse(e)}catch(e){console.warn("[WasmBridge] parse_vcd WASM call failed, using JS fallback:",e)}return ai(i)}lintHdl(i,e){if(this.wasmReady&&this.exports)try{const t=si[i],n=this.callWithRetry(e,(r,l,a,c,d)=>r.lint_hdl(t,l,a,c,d)),s=JSON.parse(n);return Array.isArray(s)?s:s&&Array.isArray(s.diagnostics)?s.diagnostics:[]}catch(t){console.warn("[WasmBridge] lint_hdl WASM call failed, using JS fallback:",t)}return li(i,e)}callWithRetry(i,e){const t=this.exports;if(!t)throw new Error("WASM exports not initialized");const n=ii.encode(i),s=n.byteLength,r=Math.max(s,1),l=t.blood_alloc(r,16)>>>0;if(!l)throw new Error("WASM allocation failed for input buffer");try{new Uint8Array(t.memory.buffer).set(n,l);let a=Math.min(ye,Math.max(4096,s*4));for(;;){const c=t.blood_alloc(a,16)>>>0;if(!c)throw new Error("WASM allocation failed for output buffer");try{const d=e(t,l,s,c,a);if(d===-1){if(a>=ye)break;a=Math.min(ye,a*2);continue}if(d<0)throw new Error(`WASM kernel returned error code ${d}`);if(d>a)throw new Error(`WASM kernel wrote ${d} bytes exceeding capacity ${a}`);const h=new Uint8Array(t.memory.buffer,c,d);return oi.decode(h)}finally{t.blood_free(c,a)}}throw new Error("WASM output buffer exceeded maximum capacity")}finally{t.blood_free(l,r)}}}function ai(o){let i="1ns",e=0,t=0,n=!0;const s=new Map,r=[],l=[],a=o.split(/\r?\n/);for(let c=0;c<a.length;c++){const d=a[c].trim();if(!d)continue;if(n){if(d.startsWith("$timescale")){const u=d.replace("$timescale","").replace("$end","").trim();u?i=u:c+1<a.length&&(i=a[++c].replace("$end","").trim()||i);continue}if(d.startsWith("$scope")){const u=d.split(/\s+/);u.length>=3&&u[2]!=="$end"&&l.push(u[2]);continue}if(d.startsWith("$upscope")){l.pop();continue}if(d.startsWith("$var")){const u=d.split(/\s+/);if(u.length>=5){const g=Math.max(1,parseInt(u[2],10)||1),v=u[3],m=u[4],x=l.length>0?`${l.join(".")}.${m}`:m;if(!s.has(v)){const S={id:v,name:x,width:g,changes:[]};s.set(v,S),r.push(S)}}continue}d.startsWith("$enddefinitions")&&(n=!1);continue}if(d.startsWith("$"))continue;if(d.startsWith("#")){const u=parseInt(d.slice(1),10);Number.isNaN(u)||(t=u,u>e&&(e=u));continue}const h=d[0];if(h==="0"||h==="1"||h==="x"||h==="X"||h==="z"||h==="Z"){const u=d.slice(1).trim(),g=s.get(u);g&&g.changes.push([t,h.toLowerCase()]);continue}if(h==="b"||h==="B"||h==="r"||h==="R"){const u=d.search(/\s/);if(u>1){const g=d.slice(1,u).toLowerCase(),v=d.slice(u+1).trim(),m=s.get(v);m&&m.changes.push([t,g])}}}return{timescale:i,endTime:e,signals:r}}function li(o,i){const e=[],t=i.split(/\r?\n/);if(i.trim().length===0)return e.push({line:1,col:1,severity:"warning",code:"HDL001",message:"Source file is empty."}),e;if(o==="vhdl"){let h=!1,u=!1,g=0,v=1,m=0,x=1,S=0;return t.forEach((b,w)=>{const p=w+1,k=b.replace(/--.*$/,"").trim();if(!k)return;(k.replace(/""/g,"").match(/"/g)??[]).length%2!==0&&e.push({line:p,col:b.indexOf('"')+1,severity:"error",code:"HDL-E02",message:"Unclosed string literal."});const y=k.replace(/"(?:""|[^"])*"/g,'""'),C=g;S>0&&C===0&&(/^(if|elsif|else|end|when|for|while|case|process|begin|architecture|entity|signal|variable|constant|library|use)\b/i.test(y)||/<=|:=/.test(y))&&(e.push({line:S,col:1,severity:"error",code:"HDL-E04",message:"Missing semicolon ';' at end of statement."}),S=0);for(let R=0;R<y.length;R++)y[R]==="("?(g++,v=p):y[R]===")"&&(g>0?g--:e.push({line:p,col:R+1,severity:"error",code:"HDL-E03",message:"Unexpected closing parenthesis ')' without matching '('."}));/^entity\s+\w+\s+is\b/i.test(y)&&(h=!0),/^architecture\s+\w+\s+of\b/i.test(y)&&(u=!0),/\bend\s+if\b/i.test(y)?m>0?m--:e.push({line:p,col:1,severity:"error",code:"HDL-E01",message:"Unexpected 'end if' without matching 'if'."}):/^\s*if\b/i.test(y)&&(m++,x=p),/\bvariable\b/i.test(y)&&/<=/.test(y)&&e.push({line:p,col:b.indexOf("<=")+1,severity:"error",code:"VHDL101",message:'Variables must be assigned with ":=" rather than "<=".'}),y.endsWith(";")?S=0:g===0&&!/\b(is|begin|then|else|loop|generate|record|port|generic|map)\s*$/i.test(y)&&!/^(process|\w+\s*:\s*process|when)\b/i.test(y)&&!/[(,>]$/.test(y)&&S===0&&(S=p)}),S>0&&e.push({line:S,col:1,severity:"error",code:"HDL-E04",message:"Missing semicolon ';' at end of statement."}),g>0&&e.push({line:v,col:1,severity:"error",code:"HDL-E03",message:"Unclosed parenthesis '(' missing matching ')'."}),m>0&&e.push({line:x,col:1,severity:"error",code:"HDL-E01",message:"Unmatched 'if' missing closing 'end if'."}),h||e.push({line:1,col:1,severity:"error",code:"VHDL001",message:"Missing VHDL entity declaration."}),u||e.push({line:1,col:1,severity:"warning",code:"VHDL002",message:"Missing VHDL architecture body."}),e}let n=0,s=0,r=0,l=1,a=!1,c=1,d=!1;return t.forEach((h,u)=>{const g=u+1;let v="";for(let b=0;b<h.length;b++)if(a)h[b]==="*"&&h[b+1]==="/"&&(a=!1,b++);else{if(h[b]==="/"&&h[b+1]==="/")break;h[b]==="/"&&h[b+1]==="*"?(a=!0,c=g,b++):v+=h[b]}const m=v.trim();if(!m)return;for(let b=0;b<m.length;b++)m[b]==="("?(r++,l=g):m[b]===")"&&(r>0?r--:e.push({line:g,col:b+1,severity:"error",code:"HDL-E03",message:"Unexpected closing parenthesis ')' without matching '('."}));/\bmodule\b/.test(m)&&!/\bendmodule\b/.test(m)&&n++,/\bendmodule\b/.test(m)&&n--;const x=(m.match(/\bbegin\b/g)??[]).length,S=(m.match(/\bend\b/g)??[]).length;s+=x-S,/\balways_ff\b|\balways\s*@\s*\(\s*posedge\b/.test(m)?d=!0:s<=0&&(d=!1),d&&/^\w[\w[\]:\s]*\s*=\s*[^=]/.test(m)&&!/\b(localparam|parameter|int|integer)\b/.test(m)&&e.push({line:g,col:h.indexOf("=")+1,severity:"warning",code:"SV201",message:'Blocking assignment ("=") inside sequential block; prefer non-blocking ("<=").'})}),a&&e.push({line:c,col:1,severity:"error",code:"HDL-E02",message:"Unclosed block comment '/*'."}),r>0&&e.push({line:l,col:1,severity:"error",code:"HDL-E03",message:"Unclosed parenthesis '(' missing matching ')'."}),n!==0&&e.push({line:t.length,col:1,severity:"error",code:"SV001",message:"Unmatched module / endmodule block."}),s!==0&&e.push({line:t.length,col:1,severity:"error",code:"SV002",message:"Unmatched begin / end block."}),e}const rn="hdl-pg-scoped-styles",an="hdl-playground-workspace-v1",ln="hdl-playground-viewer",Pt=500,Tt={timescale:"1ns",endTime:0,signals:[]},ci=`
hdl-playground {
  display: block;
  box-sizing: border-box;
  font-family: var(--font-sans, inherit);
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
  border: 1px solid var(--border-strong, #b8bfc9);
  border-radius: 2px;
}

hdl-playground *,
hdl-playground *::before,
hdl-playground *::after {
  box-sizing: border-box;
}

.hdl-pg-shell {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: var(--hdl-pg-height, 700px);
  background: var(--bg-primary, #ffffff);
}

.hdl-pg-shell.hdl-pg-compact {
  height: 440px;
}

/* Project Tab Bar */
.hdl-pg-projbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 32px;
  padding: 0 8px 0 0;
  background: var(--bg-tertiary, #eceef2);
  border-bottom: 1px solid var(--border-strong, #b8bfc9);
  flex-shrink: 0;
}

.hdl-pg-projtabs {
  display: flex;
  align-items: stretch;
  overflow-x: auto;
  min-width: 0;
  flex: 1 1 auto;
}

.hdl-pg-projtab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 31px;
  padding: 0 8px 0 10px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px;
  color: var(--text-secondary, #5a6270);
  background: var(--bg-tertiary, #eceef2);
  border-right: 1px solid var(--border-subtle, #dcdfe4);
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
}

.hdl-pg-projtab:hover {
  color: var(--text-primary, #111315);
  background: var(--bg-secondary, #f5f6f8);
}

.hdl-pg-projtab.hdl-pg-active {
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
  font-weight: 600;
  box-shadow: inset 0 2px 0 var(--accent-primary, #1d4ed8);
}

.hdl-pg-projtab-dirty,
.hdl-pg-file-dirty {
  color: var(--accent-primary, #1d4ed8);
  font-weight: 700;
}

.hdl-pg-projtab-close {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--text-secondary, #5a6270);
  font-family: var(--font-mono, monospace);
  font-size: 11px;
  line-height: 1;
  padding: 2px 4px;
  cursor: pointer;
}

.hdl-pg-projtab-close:hover {
  color: #c62828;
  background: var(--bg-tertiary, #eceef2);
}

.hdl-pg-proj-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

/* Inline New Project Bar */
.hdl-pg-newproj-bar {
  display: none;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 6px 10px;
  background: var(--bg-secondary, #f5f6f8);
  border-bottom: 1px solid var(--border-strong, #b8bfc9);
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px;
  flex-shrink: 0;
}

.hdl-pg-newproj-bar.hdl-pg-open {
  display: flex;
}

.hdl-pg-input {
  height: 26px;
  padding: 0 7px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px;
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
  border: 1px solid var(--border-strong, #b8bfc9);
  border-radius: 0px;
  outline: none;
}

.hdl-pg-input:focus {
  border-color: var(--accent-primary, #1d4ed8);
}

/* Action Toolbar (3-column Swiss grid aligned with workspace columns) */
.hdl-pg-toolbar {
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr) minmax(0, 1fr);
  align-items: stretch;
  background: var(--bg-secondary, #f5f6f8);
  border-bottom: 1px solid var(--border-strong, #b8bfc9);
  flex-shrink: 0;
}

.hdl-pg-toolbar.hdl-pg-sidebar-collapsed {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.hdl-pg-toolbar.hdl-pg-sidebar-collapsed .hdl-pg-tb-sidebar {
  display: none;
}

.hdl-pg-tb-cell {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  padding: 6px 8px;
  flex-wrap: wrap;
}

.hdl-pg-tb-sidebar {
  justify-content: space-between;
  border-right: 1px solid var(--border-strong, #b8bfc9);
}

.hdl-pg-tb-editor {
  justify-content: space-between;
  border-right: 1px solid var(--border-strong, #b8bfc9);
}

.hdl-pg-tb-output {
  justify-content: space-between;
}

.hdl-pg-tb-left,
.hdl-pg-tb-right {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
  min-width: 0;
}

.hdl-pg-tb-right {
  margin-left: auto;
  justify-content: flex-end;
}

.hdl-pg-tab-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex: 1 1 auto;
  flex-wrap: wrap;
  min-width: 0;
}

.hdl-pg-tab-controls.hdl-pg-hidden {
  display: none;
}

.hdl-pg-tab-controls .hdl-pg-btn {
  padding: 0 6px;
  font-size: 11px;
}

@media (max-width: 920px) {
  .hdl-pg-toolbar,
  .hdl-pg-toolbar.hdl-pg-sidebar-collapsed {
    grid-template-columns: 1fr;
  }
  .hdl-pg-tb-sidebar,
  .hdl-pg-tb-editor {
    border-right: none;
    border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  }
}

.hdl-pg-group {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.hdl-pg-select,
.hdl-pg-btn {
  height: 26px;
  padding: 0 8px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px;
  line-height: 24px;
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
  border: 1px solid var(--border-strong, #b8bfc9);
  border-radius: 0px;
  cursor: pointer;
}

.hdl-pg-btn {
  appearance: none;
}

.hdl-pg-select:hover,
.hdl-pg-btn:hover:not(:disabled) {
  background: var(--bg-tertiary, #eceef2);
}

.hdl-pg-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.hdl-pg-btn.hdl-pg-active {
  background: var(--text-primary, #111315);
  color: var(--text-inverse, #ffffff);
  border-color: var(--text-primary, #111315);
}

.hdl-pg-btn-primary {
  background: var(--accent-primary, #1d4ed8);
  border-color: var(--accent-primary, #1d4ed8);
  color: var(--text-inverse, #ffffff);
  font-weight: 600;
}

.hdl-pg-btn-primary:hover:not(:disabled) {
  filter: brightness(0.92);
  background: var(--accent-primary, #1d4ed8);
}

.hdl-pg-segmented {
  display: inline-flex;
}

.hdl-pg-segmented .hdl-pg-btn {
  margin-left: -1px;
}

.hdl-pg-segmented .hdl-pg-btn:first-child {
  margin-left: 0;
}

.hdl-pg-segmented .hdl-pg-btn.hdl-pg-active {
  position: relative;
  z-index: 1;
}

/* Main Workspace */
.hdl-pg-body {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  position: relative;
}

.hdl-pg-workspace {
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr) minmax(0, 1fr);
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
}

.hdl-pg-workspace.hdl-pg-sidebar-collapsed {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.hdl-pg-workspace.hdl-pg-sidebar-collapsed .hdl-pg-sidebar {
  display: none;
}

@media (max-width: 920px) {
  .hdl-pg-workspace,
  .hdl-pg-workspace.hdl-pg-sidebar-collapsed {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr 1fr;
  }
  .hdl-pg-workspace.hdl-pg-sidebar-collapsed {
    grid-template-rows: 1fr 1fr;
  }
}

/* Mobile Pane Switcher (hidden on desktop, active on <= 768px) */
.hdl-pg-mobile-nav {
  display: none;
}

@media (max-width: 768px) {
  .hdl-pg-projbar {
    flex-wrap: nowrap;
    padding-right: 4px;
  }

  .hdl-pg-projbar-actions {
    gap: 4px;
  }

  .hdl-pg-toolbar,
  .hdl-pg-toolbar.hdl-pg-sidebar-collapsed {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    grid-template-columns: none;
  }

  .hdl-pg-toolbar::-webkit-scrollbar {
    display: none;
  }

  .hdl-pg-tb-sidebar {
    display: none;
  }

  .hdl-pg-tb-editor,
  .hdl-pg-tb-output {
    flex: 1 0 auto;
    border-right: none;
    border-bottom: none;
    padding: 5px 8px;
  }

  .hdl-pg-shell[data-mobile-pane="files"] .hdl-pg-tb-output,
  .hdl-pg-shell[data-mobile-pane="editor"] .hdl-pg-tb-output,
  .hdl-pg-shell[data-mobile-pane="output"] .hdl-pg-tb-editor {
    display: none;
  }

  .hdl-pg-mobile-nav {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    flex: 0 0 auto;
    background: var(--bg-tertiary, #eceef2);
    border-bottom: 1px solid var(--border-strong, #b8bfc9);
  }

  .hdl-pg-mobile-tab {
    appearance: none;
    height: 34px;
    padding: 0 8px;
    border: none;
    border-right: 1px solid var(--border-subtle, #dcdfe4);
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--text-secondary, #5a6270);
    font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.03em;
    cursor: pointer;
  }

  .hdl-pg-mobile-tab:last-child {
    border-right: none;
  }

  .hdl-pg-mobile-tab.hdl-pg-active {
    background: var(--bg-primary, #ffffff);
    color: var(--text-primary, #111315);
    border-bottom-color: var(--accent-primary, #1d4ed8);
  }

  .hdl-pg-workspace,
  .hdl-pg-workspace.hdl-pg-sidebar-collapsed {
    display: flex;
    flex-direction: column;
    grid-template-columns: none;
    grid-template-rows: none;
  }

  .hdl-pg-shell .hdl-pg-sidebar,
  .hdl-pg-shell .hdl-pg-editor-pane,
  .hdl-pg-shell .hdl-pg-output-pane,
  .hdl-pg-shell .hdl-pg-workspace.hdl-pg-sidebar-collapsed .hdl-pg-sidebar {
    display: none;
    max-height: none;
    border-right: none;
    border-bottom: none;
  }

  .hdl-pg-shell[data-mobile-pane="files"] .hdl-pg-workspace .hdl-pg-sidebar {
    display: flex;
    flex: 1 1 auto;
    width: 100%;
  }

  .hdl-pg-shell[data-mobile-pane="editor"] .hdl-pg-workspace .hdl-pg-editor-pane {
    display: flex;
    flex: 1 1 auto;
    width: 100%;
  }

  .hdl-pg-shell[data-mobile-pane="output"] .hdl-pg-workspace .hdl-pg-output-pane {
    display: flex;
    flex: 1 1 auto;
    width: 100%;
  }

  .hdl-pg-fileitem {
    padding: 8px 10px;
  }

  .hdl-pg-file-del {
    opacity: 0.85;
    padding: 2px 6px;
  }

  .hdl-pg-rtl-preview-body {
    touch-action: none;
  }
}

/* File Browser Sidebar */
.hdl-pg-sidebar {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: var(--bg-secondary, #f5f6f8);
  border-right: 1px solid var(--border-strong, #b8bfc9);
  overflow: hidden;
}

.hdl-pg-sidebar-files {
  flex: 1 1 55%;
  min-height: 0;
  overflow-y: auto;
}

.hdl-pg-sidebar-tests {
  flex: 0 0 45%;
  min-height: 110px;
  display: flex;
  flex-direction: column;
  border-top: 2px solid var(--border-strong, #b8bfc9);
  background: var(--bg-secondary, #f5f6f8);
  overflow: hidden;
}

.hdl-pg-tests-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px;
  background: var(--bg-tertiary, #eceef2);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  flex-shrink: 0;
}

.hdl-pg-tests-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}

.hdl-pg-test-group {
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
}

.hdl-pg-test-group-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  background: var(--bg-secondary, #f5f6f8);
  padding: 5px 8px;
  text-align: left;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  font-weight: 600;
  color: var(--text-primary, #111315);
  cursor: pointer;
  user-select: none;
}

.hdl-pg-test-group-hdr:hover {
  background: var(--bg-tertiary, #eceef2);
}

.hdl-pg-test-group-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.hdl-pg-test-group-run {
  height: 18px;
  padding: 0 5px;
  font-size: 10px;
  line-height: 16px;
}

.hdl-pg-test-group-left {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  overflow: hidden;
}

.hdl-pg-test-chevron {
  display: inline-block;
  width: 10px;
  font-size: 10px;
  color: var(--text-secondary, #5a6270);
  flex-shrink: 0;
}

.hdl-pg-test-group-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hdl-pg-test-count {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-secondary, #5a6270);
  background: var(--bg-primary, #ffffff);
  border: 1px solid var(--border-subtle, #dcdfe4);
  padding: 0 4px;
  line-height: 15px;
  flex-shrink: 0;
}

.hdl-pg-test-count.hdl-pg-count-pass {
  color: #15803d;
  border-color: rgba(21, 128, 61, 0.45);
  background: rgba(21, 128, 61, 0.08);
}

.hdl-pg-test-count.hdl-pg-count-fail {
  color: #c62828;
  border-color: rgba(198, 40, 40, 0.45);
  background: rgba(198, 40, 40, 0.08);
}

.hdl-pg-status-pill {
  display: inline-block;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  padding: 0 4px;
  line-height: 15px;
  border: 1px solid var(--border-subtle, #dcdfe4);
  flex-shrink: 0;
}

.hdl-pg-status-pass {
  color: #15803d;
  border-color: rgba(21, 128, 61, 0.45);
  background: rgba(21, 128, 61, 0.1);
}

.hdl-pg-status-fail {
  color: #c62828;
  border-color: rgba(198, 40, 40, 0.45);
  background: rgba(198, 40, 40, 0.1);
}

.hdl-pg-status-idle {
  color: var(--text-secondary, #5a6270);
  background: var(--bg-secondary, #f5f6f8);
}

.hdl-pg-test-list {
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--bg-primary, #ffffff);
  border-top: 1px solid var(--border-subtle, #dcdfe4);
}

.hdl-pg-test-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 4px 8px 4px 18px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  color: var(--text-primary, #111315);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  cursor: pointer;
}

.hdl-pg-test-item:last-child {
  border-bottom: none;
}

.hdl-pg-test-item:hover {
  background: var(--bg-tertiary, #eceef2);
}

.hdl-pg-test-item.hdl-pg-selected {
  background: rgba(29, 78, 216, 0.08);
  color: var(--accent-primary, #1d4ed8);
  font-weight: 600;
  box-shadow: inset 2px 0 0 var(--accent-primary, #1d4ed8);
}

.hdl-pg-test-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
}

.hdl-pg-test-run {
  flex-shrink: 0;
  height: 18px;
  padding: 0 5px;
  font-size: 10px;
  line-height: 16px;
}

@media (max-width: 920px) {
  .hdl-pg-sidebar {
    border-right: none;
    border-bottom: 1px solid var(--border-strong, #b8bfc9);
    max-height: 240px;
  }
  .hdl-pg-sidebar-files {
    flex: 1 1 55%;
  }
  .hdl-pg-sidebar-tests {
    flex: 0 0 45%;
    min-height: 84px;
  }
}

.hdl-pg-section {
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
}

.hdl-pg-section-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px;
  background: var(--bg-tertiary, #eceef2);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
}

.hdl-pg-section-title {
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-secondary, #5a6270);
}

.hdl-pg-section-btns {
  display: flex;
  align-items: center;
  gap: 4px;
}

.hdl-pg-mini-btn {
  appearance: none;
  height: 20px;
  padding: 0 5px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10.5px;
  line-height: 18px;
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
  border: 1px solid var(--border-strong, #b8bfc9);
  border-radius: 0px;
  cursor: pointer;
}

.hdl-pg-mini-btn:hover:not(:disabled) {
  background: var(--bg-tertiary, #eceef2);
}

.hdl-pg-mini-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.hdl-pg-mini-btn.hdl-pg-active {
  background: var(--text-primary, #111315);
  color: var(--text-inverse, #ffffff);
  border-color: var(--text-primary, #111315);
}

.hdl-pg-mini-btn.hdl-pg-dirty {
  border-color: var(--accent-primary, #1d4ed8);
  color: var(--accent-primary, #1d4ed8);
  background: rgba(29, 78, 216, 0.08);
  font-weight: 600;
}

.hdl-pg-mini-btn.hdl-pg-dirty:hover:not(:disabled) {
  background: rgba(29, 78, 216, 0.14);
}

.hdl-pg-newfile-row {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 5px 6px;
  background: var(--bg-primary, #ffffff);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
}

.hdl-pg-newfile-row .hdl-pg-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 22px;
  font-size: 11px;
  padding: 0 5px;
}

.hdl-pg-filelist {
  list-style: none;
  margin: 0;
  padding: 0;
}

.hdl-pg-fileitem {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 5px 8px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px;
  color: var(--text-primary, #111315);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  cursor: pointer;
}

.hdl-pg-fileitem:last-child {
  border-bottom: none;
}

.hdl-pg-fileitem:hover {
  background: var(--bg-tertiary, #eceef2);
}

.hdl-pg-fileitem.hdl-pg-active {
  background: var(--bg-primary, #ffffff);
  color: var(--accent-primary, #1d4ed8);
  font-weight: 600;
  box-shadow: inset 2px 0 0 var(--accent-primary, #1d4ed8);
}

.hdl-pg-filename {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
}

.hdl-pg-file-del {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--text-secondary, #5a6270);
  font-family: var(--font-mono, monospace);
  font-size: 11px;
  padding: 1px 4px;
  cursor: pointer;
  opacity: 0.45;
}

.hdl-pg-fileitem:hover .hdl-pg-file-del {
  opacity: 1;
}

.hdl-pg-file-del:hover {
  color: #c62828;
}

.hdl-pg-file-empty {
  padding: 7px 8px;
  font-family: var(--font-mono, monospace);
  font-size: 11px;
  color: var(--text-secondary, #5a6270);
}

/* Editor & Output Panes */
.hdl-pg-editor-pane {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  border-right: 1px solid var(--border-strong, #b8bfc9);
  overflow: hidden;
}

@media (max-width: 920px) {
  .hdl-pg-editor-pane {
    border-right: none;
    border-bottom: 1px solid var(--border-strong, #b8bfc9);
  }
}

.hdl-pg-editor-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 30px;
  padding: 0 10px;
  background: var(--bg-secondary, #f5f6f8);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  flex-shrink: 0;
}

.hdl-pg-editor-filepath {
  color: var(--text-primary, #111315);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hdl-pg-editor-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.hdl-pg-indent-badge {
  color: var(--text-secondary, #5a6270);
  font-size: 10.5px;
  user-select: none;
}

.hdl-pg-editor-host {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

.hdl-pg-md-preview {
  display: none;
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: 14px 18px;
  background: var(--bg-primary, #ffffff);
  color: var(--text-primary, #111315);
  font-size: 13px;
  line-height: 1.6;
}

.hdl-pg-md-preview.hdl-pg-visible {
  display: block;
}

.hdl-pg-md-preview h1,
.hdl-pg-md-preview h2,
.hdl-pg-md-preview h3,
.hdl-pg-md-preview h4 {
  margin: 0.9em 0 0.45em;
  line-height: 1.3;
  color: var(--text-primary, #111315);
}

.hdl-pg-md-preview h1:first-child,
.hdl-pg-md-preview h2:first-child {
  margin-top: 0;
}

.hdl-pg-md-preview h1 {
  font-size: 1.35em;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
}

.hdl-pg-md-preview h2 {
  font-size: 1.15em;
}

.hdl-pg-md-preview h3 {
  font-size: 1.02em;
}

.hdl-pg-md-preview p {
  margin: 0 0 0.75em;
}

.hdl-pg-md-preview ul,
.hdl-pg-md-preview ol {
  margin: 0 0 0.75em;
  padding-left: 1.4em;
}

.hdl-pg-md-preview li {
  margin-bottom: 0.25em;
}

.hdl-pg-md-preview code {
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 0.9em;
  padding: 1px 4px;
  background: var(--bg-secondary, #f5f6f8);
  border: 1px solid var(--border-subtle, #dcdfe4);
}

.hdl-pg-md-preview pre {
  margin: 0 0 0.9em;
  padding: 10px 12px;
  overflow-x: auto;
  background: var(--bg-secondary, #f5f6f8);
  border: 1px solid var(--border-subtle, #dcdfe4);
}

.hdl-pg-md-preview pre code {
  padding: 0;
  border: none;
  background: transparent;
  font-size: 11.5px;
}

.hdl-pg-md-preview a {
  color: var(--accent-primary, #1d4ed8);
  text-decoration: underline;
}

/* WaveDrom Live Preview Panel */
.hdl-pg-wd-preview {
  display: none;
  flex: 0 0 42%;
  min-height: 120px;
  max-height: 55%;
  flex-direction: column;
  border-top: 2px solid var(--border-strong, #b8bfc9);
  background: var(--bg-primary, #ffffff);
  overflow: hidden;
}

.hdl-pg-wd-preview.hdl-pg-visible {
  display: flex;
}

.hdl-pg-wd-preview-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 26px;
  padding: 0 10px;
  background: var(--bg-tertiary, #eceef2);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10.5px;
  flex-shrink: 0;
}

.hdl-pg-wd-preview-title {
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-secondary, #5a6270);
}

.hdl-pg-wd-preview-meta {
  color: var(--text-secondary, #5a6270);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hdl-pg-wd-preview-meta.hdl-pg-wd-meta-err {
  color: #c62828;
  font-weight: 600;
}

.hdl-pg-wd-error {
  display: none;
  padding: 6px 10px;
  background: rgba(198, 40, 40, 0.08);
  border-bottom: 1px solid rgba(198, 40, 40, 0.35);
  color: #c62828;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  flex-shrink: 0;
}

.hdl-pg-wd-error.hdl-pg-visible {
  display: block;
}

.hdl-pg-wd-preview-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: 8px 10px;
  background: var(--bg-primary, #ffffff);
}

.hdl-pg-wd-svg {
  display: block;
}

/* Lazy RTL Schematic / Diagram Preview Panel */
.hdl-pg-rtl-preview {
  display: none;
  flex: 0 0 46%;
  min-height: 140px;
  max-height: 60%;
  flex-direction: column;
  border-top: 2px solid var(--border-strong, #b8bfc9);
  background: var(--bg-primary, #ffffff);
  overflow: hidden;
}

.hdl-pg-rtl-preview.hdl-pg-visible {
  display: flex;
}

.hdl-pg-rtl-preview.hdl-pg-expanded {
  flex: 1 1 auto;
  max-height: none;
  border-top: none;
}

.hdl-pg-rtl-preview-hdr {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 26px;
  padding: 2px 10px;
  background: var(--bg-tertiary, #eceef2);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10.5px;
  flex-shrink: 0;
  flex-wrap: wrap;
}

.hdl-pg-rtl-preview-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.hdl-pg-rtl-mode-seg {
  display: inline-flex;
}

.hdl-pg-rtl-mode-seg .hdl-pg-mini-btn {
  margin-left: -1px;
}

.hdl-pg-rtl-mode-seg .hdl-pg-mini-btn:first-child {
  margin-left: 0;
}

.hdl-pg-rtl-mode-seg .hdl-pg-mini-btn.hdl-pg-active {
  position: relative;
  z-index: 1;
}

.hdl-pg-rtl-preview-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.hdl-pg-rtl-style-wrap {
  position: relative;
  display: inline-flex;
}

.hdl-pg-rtl-style-menu {
  display: none;
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 30;
  min-width: 214px;
  padding: 8px 10px;
  background: var(--bg-primary, #ffffff);
  color: var(--text-primary, #111315);
  border: 1px solid var(--border-strong, #b8bfc9);
  border-radius: 2px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.16);
  flex-direction: column;
  gap: 8px;
}

.hdl-pg-rtl-style-menu.hdl-pg-open {
  display: flex;
}

.hdl-pg-rtl-style-sec {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.hdl-pg-rtl-style-sec + .hdl-pg-rtl-style-sec {
  padding-top: 7px;
  border-top: 1px solid var(--border-subtle, #dcdfe4);
}

.hdl-pg-rtl-style-lbl {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--text-secondary, #5a6270);
}

.hdl-pg-rtl-style-seg {
  display: flex;
  width: 100%;
}

.hdl-pg-rtl-style-seg .hdl-pg-mini-btn {
  flex: 1 1 50%;
  margin-left: -1px;
  text-align: center;
}

.hdl-pg-rtl-style-seg .hdl-pg-mini-btn:first-child {
  margin-left: 0;
}

.hdl-pg-rtl-style-seg .hdl-pg-mini-btn.hdl-pg-active {
  position: relative;
  z-index: 1;
}

.hdl-pg-rtl-style-check {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  color: var(--text-primary, #111315);
  cursor: pointer;
  user-select: none;
}

.hdl-pg-rtl-style-check input {
  margin: 0;
  accent-color: var(--accent-primary, #1d4ed8);
  cursor: pointer;
}

.hdl-pg-rtl-preview-body {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  padding: 0;
  background: var(--bg-primary, #ffffff);
  cursor: grab;
  user-select: none;
}

.hdl-pg-rtl-preview-body.hdl-pg-grabbing {
  cursor: grabbing;
}

.hdl-pg-rtl-stage {
  display: inline-block;
  transform-origin: 0 0;
  will-change: transform;
}

.hdl-pg-rtl-svg {
  display: block;
}

.hdl-pg-rtl-empty {
  padding: 16px 14px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  color: var(--text-secondary, #5a6270);
}

.hdl-pg-output-pane {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: var(--bg-primary, #ffffff);
}

.hdl-pg-tabs {
  display: flex;
  align-items: center;
  background: var(--bg-secondary, #f5f6f8);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  height: 30px;
  flex-shrink: 0;
}

.hdl-pg-tab {
  appearance: none;
  height: 100%;
  padding: 0 12px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px;
  color: var(--text-secondary, #5a6270);
  background: transparent;
  border: none;
  border-right: 1px solid var(--border-subtle, #dcdfe4);
  cursor: pointer;
}

.hdl-pg-tab:hover {
  color: var(--text-primary, #111315);
}

.hdl-pg-tab.hdl-pg-active {
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
  font-weight: 600;
  border-bottom: 2px solid var(--accent-primary, #1d4ed8);
}

.hdl-pg-tab.hdl-pg-tab-pass {
  color: #15803d;
}

.hdl-pg-tab.hdl-pg-tab-fail {
  color: #c62828;
}

.hdl-pg-panel {
  display: none;
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
}

.hdl-pg-panel.hdl-pg-active {
  display: block;
}

.hdl-pg-panel.hdl-pg-wave-panel.hdl-pg-active {
  display: flex;
  flex-direction: row;
  overflow: hidden;
}

.hdl-pg-probes-pane {
  display: none;
  flex: 0 0 198px;
  min-width: 0;
  min-height: 0;
  flex-direction: column;
  background: var(--bg-secondary, #f5f6f8);
  border-right: 1px solid var(--border-strong, #b8bfc9);
  overflow: hidden;
}

.hdl-pg-probes-pane.hdl-pg-open {
  display: flex;
}

.hdl-pg-probes-hdr {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 6px 8px;
  background: var(--bg-tertiary, #eceef2);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  flex-shrink: 0;
}

.hdl-pg-probes-hdr-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.hdl-pg-probes-test {
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10.5px;
  color: var(--accent-primary, #1d4ed8);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hdl-pg-probes-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.hdl-pg-probes-filter {
  width: 100%;
  height: 22px;
  padding: 0 6px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
  border: 1px solid var(--border-strong, #b8bfc9);
  border-radius: 0px;
  outline: none;
}

.hdl-pg-probes-filter:focus {
  border-color: var(--accent-primary, #1d4ed8);
}

.hdl-pg-probes-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}

.hdl-pg-probe-group-hdr {
  padding: 4px 8px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-secondary, #5a6270);
  background: var(--bg-secondary, #f5f6f8);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
}

.hdl-pg-probe-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  cursor: pointer;
  user-select: none;
}

.hdl-pg-probe-item:hover {
  background: var(--bg-tertiary, #eceef2);
}

.hdl-pg-probe-item input[type="checkbox"] {
  margin: 0;
  cursor: pointer;
  flex-shrink: 0;
}

.hdl-pg-probe-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
}

.hdl-pg-probe-dir {
  display: inline-block;
  min-width: 24px;
  text-align: center;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.03em;
  line-height: 14px;
  padding: 0 2px;
  border: 1px solid var(--border-subtle, #dcdfe4);
  flex-shrink: 0;
}

.hdl-pg-dir-in {
  color: var(--accent-primary, #1d4ed8);
  border-color: rgba(29, 78, 216, 0.35);
  background: rgba(29, 78, 216, 0.08);
}

.hdl-pg-dir-out {
  color: #0f766e;
  border-color: rgba(15, 118, 110, 0.35);
  background: rgba(15, 118, 110, 0.08);
}

.hdl-pg-dir-inout {
  color: #b45309;
  border-color: rgba(180, 83, 9, 0.35);
  background: rgba(180, 83, 9, 0.08);
}

.hdl-pg-probe-width {
  font-size: 10px;
  color: var(--text-secondary, #5a6270);
  flex-shrink: 0;
}

.hdl-pg-wave-main {
  flex: 1 1 auto;
  min-width: 0;
  height: 100%;
  overflow: hidden;
}

.hdl-pg-wave-host {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.hdl-pg-console {
  margin: 0;
  padding: 10px 12px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--text-primary, #111315);
}

.hdl-pg-diag-list {
  list-style: none;
  margin: 0;
  padding: 0;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px;
}

.hdl-pg-diag-item {
  display: grid;
  grid-template-columns: 64px minmax(88px, auto) 1fr;
  gap: 8px;
  padding: 7px 10px;
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  align-items: baseline;
  cursor: pointer;
}

.hdl-pg-diag-item:hover {
  background: var(--bg-secondary, #f4f5f7);
}

.hdl-pg-diag-empty {
  padding: 12px;
  color: var(--text-secondary, #5a6270);
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px;
}

.hdl-pg-sev-error {
  color: #c62828;
  font-weight: 600;
}

.hdl-pg-sev-warning {
  color: #b45309;
  font-weight: 600;
}

.hdl-pg-sev-info {
  color: var(--accent-primary, #1d4ed8);
  font-weight: 600;
}

/* Test Output Panel */
.hdl-pg-tests-out-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  background: var(--bg-secondary, #f5f6f8);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
}

.hdl-pg-tests-out-summary {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.hdl-pg-tests-out-list {
  display: flex;
  flex-direction: column;
}

.hdl-pg-test-card {
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  background: var(--bg-primary, #ffffff);
}

.hdl-pg-test-card.hdl-pg-selected {
  box-shadow: inset 3px 0 0 var(--accent-primary, #1d4ed8);
}

.hdl-pg-test-card-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  background: var(--bg-secondary, #f5f6f8);
  border-bottom: 1px solid var(--border-subtle, #dcdfe4);
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  cursor: pointer;
}

.hdl-pg-test-card-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
}

.hdl-pg-test-card-title {
  font-weight: 600;
  color: var(--text-primary, #111315);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hdl-pg-test-card-sim {
  color: var(--text-secondary, #5a6270);
  font-size: 10.5px;
  flex-shrink: 0;
}

.hdl-pg-test-card-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  color: var(--text-secondary, #5a6270);
  font-size: 10.5px;
}

.hdl-pg-test-card-pre {
  margin: 0;
  padding: 7px 10px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  line-height: 1.45;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--text-primary, #111315);
  background: var(--bg-primary, #ffffff);
}

.hdl-pg-test-card-pre.hdl-pg-test-pre-fail {
  background: rgba(198, 40, 40, 0.04);
}

.hdl-pg-test-card-pre.hdl-pg-test-pre-idle {
  color: var(--text-secondary, #5a6270);
}

/* Empty Workspace State */
.hdl-pg-empty-state {
  display: none;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 24px;
  background: var(--bg-primary, #ffffff);
  text-align: center;
}

.hdl-pg-empty-state.hdl-pg-visible {
  display: flex;
}

.hdl-pg-empty-title {
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary, #111315);
}

.hdl-pg-empty-sub {
  font-size: 12px;
  color: var(--text-secondary, #5a6270);
  max-width: 380px;
}

.hdl-pg-empty-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
}
`;function di(){if(document.getElementById(rn))return;const o=document.createElement("style");o.id=rn,o.textContent=ci,document.head.appendChild(o)}function Lt(o){return o==="vhdl"||o==="verilog"||o==="systemverilog"}function cn(o){switch(o){case"vhdl":return"vhd";case"systemverilog":return"sv";case"verilog":return"v"}}function Yt(o){return o.useTabs?`Tabs: ${o.size}`:`Spaces: ${o.size}`}function hi(o){const i=o.trim();if(!i)return!1;if(i.startsWith("#")||i.startsWith("/")||i.startsWith("./")||i.startsWith("../"))return!0;try{const e=new URL(i,"https://example.invalid");return e.protocol==="https:"||e.protocol==="http:"||e.protocol==="mailto:"}catch{return!1}}function ee(o,i){const e=/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;let t=0,n;for(;(n=e.exec(i))!==null;){n.index>t&&o.appendChild(document.createTextNode(i.slice(t,n.index)));const s=n[0];if(s.startsWith("`")&&s.endsWith("`")){const r=document.createElement("code");r.textContent=s.slice(1,-1),o.appendChild(r)}else if(s.startsWith("**")&&s.endsWith("**")){const r=document.createElement("strong");r.textContent=s.slice(2,-2),o.appendChild(r)}else if(s.startsWith("[")){const r=s.match(/^\[([^\]]+)\]\(([^)]+)\)$/);if(r&&hi(r[2])){const l=document.createElement("a");l.textContent=r[1],l.href=r[2].trim(),l.target="_blank",l.rel="noopener noreferrer",o.appendChild(l)}else o.appendChild(document.createTextNode(s))}t=e.lastIndex}t<i.length&&o.appendChild(document.createTextNode(i.slice(t)))}function gi(o,i){o.textContent="";const e=i.split(/\r?\n/);let t=0;for(;t<e.length;){const n=e[t];if(/^\s*```/.test(n)){const a=[];for(t+=1;t<e.length&&!/^\s*```/.test(e[t]);)a.push(e[t]),t+=1;t<e.length&&(t+=1);const c=document.createElement("pre"),d=document.createElement("code");d.textContent=a.join(`
`),c.appendChild(d),o.appendChild(c);continue}if(!n.trim()){t+=1;continue}const s=n.match(/^(#{1,6})\s+(.*)$/);if(s){const a=Math.min(6,s[1].length),c=document.createElement(`h${a}`);ee(c,s[2].trim()),o.appendChild(c),t+=1;continue}if(/^\s*[-*+]\s+/.test(n)){const a=document.createElement("ul");for(;t<e.length&&/^\s*[-*+]\s+/.test(e[t]);){const c=document.createElement("li");ee(c,e[t].replace(/^\s*[-*+]\s+/,"")),a.appendChild(c),t+=1}o.appendChild(a);continue}if(/^\s*\d+\.\s+/.test(n)){const a=document.createElement("ol");for(;t<e.length&&/^\s*\d+\.\s+/.test(e[t]);){const c=document.createElement("li");ee(c,e[t].replace(/^\s*\d+\.\s+/,"")),a.appendChild(c),t+=1}o.appendChild(a);continue}const r=[];for(;t<e.length&&e[t].trim()!==""&&!/^\s*```/.test(e[t])&&!/^#{1,6}\s+/.test(e[t])&&!/^\s*([-*+]|\d+\.)\s+/.test(e[t]);)r.push(e[t]),t+=1;const l=document.createElement("p");ee(l,r.join(" ")),o.appendChild(l)}}class pi extends HTMLElement{constructor(){super(...arguments);f(this,"bridge",new ri);f(this,"langCompartment",new ue);f(this,"indentCompartment",new ue);f(this,"readOnlyCompartment",new ue);f(this,"editor",null);f(this,"classicViewer",null);f(this,"surferViewer",null);f(this,"viewerMode","surfer");f(this,"diagFilter","all");f(this,"testFilter","all");f(this,"themeObserver",null);f(this,"projects",[]);f(this,"activeProjectId",null);f(this,"runtimeStates",new Map);f(this,"editorViewStates",new On);f(this,"editorScrollRestoreSeq",0);f(this,"dirtyStructureProjects",new Set);f(this,"collapsedTestGroups",new Set);f(this,"isFullMode",!0);f(this,"isInlineEmbed",!1);f(this,"sidebarOpen",!0);f(this,"probesOpen",!1);f(this,"probeFilterText","");f(this,"isSyncingEditor",!1);f(this,"newProjectOpen",!1);f(this,"newFileCategory",null);f(this,"focusNewFileInput",!1);f(this,"importTargetCategory","sources");f(this,"markdownPreview",!1);f(this,"wavePreviewOpen",!0);f(this,"wavePreviewTimer",null);f(this,"rtlDiagramOpen",!1);f(this,"rtlDiagramExpanded",!1);f(this,"rtlShowClkRstWires",!1);f(this,"rtlLineHops",!1);f(this,"rtlSymbolStandard","ansi");f(this,"rtlStyleMenuOpen",!1);f(this,"rtlDiagramMode","block");f(this,"rtlDiagramScale",1);f(this,"rtlDiagramPanX",0);f(this,"rtlDiagramPanY",0);f(this,"rtlDiagramDragging",!1);f(this,"rtlDiagramDragStartX",0);f(this,"rtlDiagramDragStartY",0);f(this,"rtlDiagramDragOrigX",0);f(this,"rtlDiagramDragOrigY",0);f(this,"rtlDiagramTimer",null);f(this,"rtlDiagramModule",null);f(this,"logicDiagramModule",null);f(this,"rtlDiagramRenderGen",0);f(this,"yosysDiagramCache",new Map);f(this,"testsRefreshTimer",null);f(this,"mountGeneration",0);f(this,"debugMode",!1);f(this,"isSynthesizing",!1);f(this,"currentIndent",{useTabs:!1,size:2});f(this,"activeTab","waveforms");f(this,"mobilePane","editor");f(this,"currentRadix","hex");f(this,"consoleLines",[]);f(this,"consoleAutoScroll",!0);f(this,"diagnostics",[]);f(this,"shellEl");f(this,"mobilePaneButtons");f(this,"projTabsEl");f(this,"loadExampleSelect");f(this,"newProjBarEl");f(this,"newProjNameInput");f(this,"newProjLangSelect");f(this,"toolbarEl");f(this,"tbSidebarEl");f(this,"tbEditorEl");f(this,"tbEditorLeftEl");f(this,"tbEditorRightEl");f(this,"tbOutputEl");f(this,"outputTabControls");f(this,"filesToggleBtn");f(this,"probesToggleBtn");f(this,"exportWaveJsonBtn");f(this,"exportWaveCsvBtn");f(this,"consoleAutoScrollBtn");f(this,"consoleCopyBtn");f(this,"consoleDownloadBtn");f(this,"consoleClearBtn");f(this,"diagFilterButtons");f(this,"diagCopyBtn");f(this,"testsRunAllToolbarBtn");f(this,"testFilterButtons");f(this,"testsResetBtn");f(this,"saveBtn");f(this,"runBtn");f(this,"synthBtn");f(this,"exportBtn");f(this,"debugBtn");f(this,"workspaceEl");f(this,"emptyStateEl");f(this,"sidebarEl");f(this,"testsPanelBodyEl",null);f(this,"testsCountEl",null);f(this,"fileInputEl");f(this,"editorFilePathEl");f(this,"mdPreviewToggleBtn");f(this,"wdPreviewToggleBtn");f(this,"rtlDiagramToggleBtn");f(this,"indentBadgeEl");f(this,"editorHostEl");f(this,"mdPreviewEl");f(this,"wdPreviewEl");f(this,"wdPreviewMetaEl");f(this,"wdPreviewErrorEl");f(this,"wdPreviewBodyEl");f(this,"rtlDiagramEl");f(this,"rtlDiagramModeButtons");f(this,"rtlStyleWrapEl");f(this,"rtlStyleBtn");f(this,"rtlStyleMenuEl");f(this,"rtlSymbolStdButtons");f(this,"rtlClkRstCheckbox");f(this,"rtlLineHopsCheckbox");f(this,"rtlDiagramExpandBtn");f(this,"rtlDiagramMetaEl");f(this,"rtlDiagramExportBtn");f(this,"rtlDiagramBodyEl");f(this,"rtlDiagramStageEl");f(this,"probesPaneEl");f(this,"probesTestLabelEl");f(this,"probesCountEl");f(this,"probesFilterInput");f(this,"probesBodyEl");f(this,"classicWaveHostEl");f(this,"surferWaveHostEl");f(this,"consolePanel",null);f(this,"consoleEl");f(this,"diagEl");f(this,"testOutputEl");f(this,"tabButtons");f(this,"tabPanels");f(this,"radixButtons");f(this,"viewerButtons");f(this,"onConsoleScroll",()=>{var t;const e=this.consolePanel;e&&(this.consoleAutoScroll=e.scrollHeight-e.scrollTop-e.clientHeight<=16,(t=this.consoleAutoScrollBtn)==null||t.classList.toggle("hdl-pg-active",this.consoleAutoScroll))});f(this,"onRtlDiagramMouseMove",e=>{this.rtlDiagramDragging&&(this.rtlDiagramPanX=this.rtlDiagramDragOrigX+(e.clientX-this.rtlDiagramDragStartX),this.rtlDiagramPanY=this.rtlDiagramDragOrigY+(e.clientY-this.rtlDiagramDragStartY),this.applyRtlDiagramTransform())});f(this,"onRtlDiagramMouseUp",()=>{var e;this.rtlDiagramDragging&&(this.rtlDiagramDragging=!1,(e=this.rtlDiagramBodyEl)==null||e.classList.remove("hdl-pg-grabbing"))});f(this,"onGlobalKeydown",e=>{if(!e.defaultPrevented){if(e.key==="Escape"&&this.rtlStyleMenuOpen){this.toggleRtlStyleMenu(!1);return}(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="s"&&(e.preventDefault(),this.saveActiveProject())}});f(this,"onDocumentMouseDown",e=>{var n;if(!this.rtlStyleMenuOpen)return;const t=e.target;t&&((n=this.rtlStyleWrapEl)!=null&&n.contains(t))||this.toggleRtlStyleMenu(!1)})}connectedCallback(){var h;this.cleanup();const e=++this.mountGeneration;di();const t=this.querySelector('script[type="text/plain"][data-hdl]'),n=t?((h=t.textContent)==null?void 0:h.trim())??"":"",s=this.getAttribute("mode")==="compact"?"compact":"full",r=this.getAttribute("preset")??"mac_stage",l=this.getAttribute("lang"),a=this.getAttribute("wasm-url")??"/apps/hdl-playground/hdl_core.wasm";if(this.isFullMode=s==="full",this.isInlineEmbed=!!n,this.sidebarOpen=this.isFullMode,this.consoleAutoScroll=!0,this.markdownPreview=!1,this.rtlDiagramOpen=!1,this.rtlDiagramExpanded=!1,this.newProjectOpen=!1,this.newFileCategory=null,this.focusNewFileInput=!1,this.isSynthesizing=!1,this.activeProjectId=null,this.consoleLines=[],this.diagnostics=[],this.viewerMode=this.restoreViewerPreference(),this.projects=[],this.runtimeStates.clear(),this.editorViewStates.clear(),this.editorScrollRestoreSeq+=1,this.dirtyStructureProjects.clear(),n){const u=l==="vhdl"||l==="verilog"||l==="systemverilog"?l:"vhdl",g=cn(u),v="inline_src_1",m={id:"inline_snippet",name:"snippet",defaultLang:u,activeFileId:v,dirty:!1,files:[{id:v,name:`top.${g}`,category:"sources",lang:u,content:n,savedContent:n}]};this.projects.push(m),this.activeProjectId=m.id}else if(!(this.isFullMode&&this.restoreWorkspaceFromStorage())){const g=(Xe(r)??xe[0]).create();this.projects.push(g),this.activeProjectId=g.id}this.renderShell(s==="compact"),this.addEventListener("keydown",this.onGlobalKeydown);const c=this.getActiveFile();this.initEditor((c==null?void 0:c.content)??"",(c==null?void 0:c.lang)??"text"),this.updateEditorHeader(),this.observeTheme(),this.renderProjectTabs(),this.renderSidebar(),this.syncToolbarState();const d=performance.now();this.bridge.init(a).then(u=>{if(!this.isConnected||e!==this.mountGeneration)return;const g=(performance.now()-d).toFixed(1),v=u?`[ENGINE] Blood WASM core active (${g} ms).`:`[ENGINE] Using JS fallback (Blood WASM unavailable, ${g} ms).`;if(this.consoleLines.push(v),this.activeProjectId&&this.getOrCreateRuntimeState(this.activeProjectId).consoleLines.push(v),this.debugLog(`WASM init (${a}): ${u?"Blood active":"JS fallback"} in ${g}ms`),u&&this.activeProjectId){const m=this.runtimeStates.get(this.activeProjectId),x=this.getActiveProject();if(m&&x&&m.vcdText)try{const S=this.bridge.parseVcd(m.vcdText);m.fullVcd=S;const b=this.buildProbedVcd(x,m,S);m.vcd=b,this.setViewerData(b,!0),this.renderProbesPanel();const w=`[VCD] Parsed ${S.signals.length} signals, endTime=${S.endTime} (${S.timescale}) via WASM: Blood.`;this.consoleLines.push(w),m.consoleLines.push(w)}catch{}}if(this.renderConsole(),this.runDiagnosticsNow(),this.editor)try{Ut(this.editor)}catch{}}),this.runSimulation()}disconnectedCallback(){this.cleanup()}cleanup(){var e,t,n,s;this.mountGeneration+=1,this.removeEventListener("keydown",this.onGlobalKeydown),document.removeEventListener("mousedown",this.onDocumentMouseDown),window.removeEventListener("mousemove",this.onRtlDiagramMouseMove),window.removeEventListener("mouseup",this.onRtlDiagramMouseUp),this.rtlDiagramDragging=!1,this.rtlStyleMenuOpen=!1,this.wavePreviewTimer!==null&&(window.clearTimeout(this.wavePreviewTimer),this.wavePreviewTimer=null),this.rtlDiagramTimer!==null&&(window.clearTimeout(this.rtlDiagramTimer),this.rtlDiagramTimer=null),this.testsRefreshTimer!==null&&(window.clearTimeout(this.testsRefreshTimer),this.testsRefreshTimer=null),this.consolePanel&&(this.consolePanel.removeEventListener("scroll",this.onConsoleScroll),this.consolePanel=null),(e=this.themeObserver)==null||e.disconnect(),this.themeObserver=null,this.yosysDiagramCache.clear(),(t=this.classicViewer)==null||t.destroy(),this.classicViewer=null,(n=this.surferViewer)==null||n.destroy(),this.surferViewer=null,(s=this.editor)==null||s.destroy(),this.editor=null,this.runtimeStates.clear()}getOrCreateRuntimeState(e){let t=this.runtimeStates.get(e);return t||(t={fullVcd:null,vcd:null,vcdText:"",selectedTestId:null,testProbes:new Map,testResults:new Map,testVcds:new Map,consoleLines:[],diagnostics:[],activeTab:"waveforms",hasSimulated:!1},this.runtimeStates.set(e,t)),t}getActiveTestKey(e,t){const s=Ot(e).flatMap(r=>r.tests);return s.length===0?(t.selectedTestId=null,"__default__"):((!t.selectedTestId||!s.some(r=>r.id===t.selectedTestId))&&(t.selectedTestId=s[0].id),t.selectedTestId)}getActiveTestMeta(e,t){const s=Ot(e).flatMap(l=>l.tests);if(s.length===0)return null;const r=this.getActiveTestKey(e,t);return s.find(l=>l.id===r)??s[0]}getOrInitProbesForTest(e,t,n){const s=e.testProbes.get(t),r=new Set(n.signals.map(a=>a.name));if(s){for(const a of Array.from(s))r.has(a)||s.delete(a);return s}const l=new Set;for(const a of n.signals)a.name.includes(".internal.")||l.add(a.name);if(l.size===0)for(const a of n.signals)l.add(a.name);return e.testProbes.set(t,l),l}buildProbedVcd(e,t,n){const s=this.getActiveTestKey(e,t),r=this.getOrInitProbesForTest(t,s,n);return{timescale:n.timescale,endTime:n.endTime,signals:n.signals.filter(l=>r.has(l.name))}}syncWaveformToSelectedTest(e,t){if(t.fullVcd&&t.fullVcd.signals.length>0){this.captureActiveViewerStates(t);const n=t.classicView,s=t.surferView,r=this.buildProbedVcd(e,t,t.fullVcd);t.vcd=r,this.setViewerData(r,!1),r.signals.length>0&&(n&&this.classicViewer&&this.classicViewer.restoreViewState(n),s&&this.surferViewer&&this.surferViewer.restoreViewState(s))}this.renderProbesPanel()}captureActiveViewerStates(e){!e.vcd||e.vcd.signals.length===0||(this.classicViewer&&(e.classicView=this.classicViewer.getViewState()),this.surferViewer&&(e.surferView=this.surferViewer.getViewState()))}restoreViewerStates(e){!e.vcd||e.vcd.signals.length===0||(e.classicView&&this.classicViewer&&this.classicViewer.restoreViewState(e.classicView),e.surferView&&this.surferViewer&&this.surferViewer.restoreViewState(e.surferView))}syncActiveRuntimeState(){if(!this.activeProjectId)return;const e=this.getOrCreateRuntimeState(this.activeProjectId);e.consoleLines=[...this.consoleLines],e.diagnostics=[...this.diagnostics],e.activeTab=this.activeTab,this.captureActiveViewerStates(e)}restoreProjectRuntimeState(e){const t=this.runtimeStates.get(e);if(!t||!t.hasSimulated){this.consoleLines=t?[...t.consoleLines]:[],this.diagnostics=t?[...t.diagnostics]:[],this.setActiveTab((t==null?void 0:t.activeTab)??"waveforms"),this.setViewerData(Tt,!1),this.renderConsole(),this.renderDiagnosticsPanel(),this.runSimulation();return}this.consoleLines=[...t.consoleLines],this.diagnostics=[...t.diagnostics],this.setActiveTab(t.activeTab);const n=this.getActiveProject();n&&t.fullVcd&&(t.vcd=this.buildProbedVcd(n,t,t.fullVcd)),this.setViewerData(t.vcd??Tt,!1),this.restoreViewerStates(t),this.renderProbesPanel(),this.renderTestOutputPanel(),this.renderConsole(),this.runDiagnosticsNow()}restoreViewerPreference(){try{return window.localStorage.getItem(ln)==="classic"?"classic":"surfer"}catch{return"surfer"}}getActiveViewer(){return this.viewerMode==="surfer"?this.surferViewer:this.classicViewer}async ensureClassicViewer(){if(this.classicViewer)return this.classicViewer;if(!this.classicWaveHostEl)return null;const e=this.mountGeneration,{WaveformViewer:t}=await Mt(async()=>{const{WaveformViewer:n}=await import("./waveform-canvas-BX5d7yw8.js");return{WaveformViewer:n}},[],import.meta.url);return!this.isConnected||e!==this.mountGeneration||!this.classicWaveHostEl?null:(this.classicViewer||(this.classicViewer=new t(this.classicWaveHostEl),this.classicViewer.setRadix(this.currentRadix)),this.classicViewer)}setMobilePane(e){var t,n;this.mobilePane=e,(t=this.shellEl)==null||t.setAttribute("data-mobile-pane",e),(n=this.mobilePaneButtons)==null||n.forEach((s,r)=>{const l=r===e;s.classList.toggle("hdl-pg-active",l),s.setAttribute("aria-selected",String(l))}),e==="output"?requestAnimationFrame(()=>{var s;this.isConnected&&((s=this.getActiveViewer())==null||s.redraw())}):e==="editor"&&requestAnimationFrame(()=>{var s;this.isConnected&&((s=this.editor)==null||s.requestMeasure(),this.rtlDiagramOpen&&this.fitRtlDiagramView())})}setViewerMode(e){if(e===this.viewerMode)return;if(this.activeProjectId){const n=this.runtimeStates.get(this.activeProjectId);n&&this.captureActiveViewerStates(n)}this.viewerMode=e;try{window.localStorage.setItem(ln,e)}catch{}this.viewerButtons.forEach((n,s)=>{n.classList.toggle("hdl-pg-active",s===e)}),this.classicWaveHostEl.style.display=e==="classic"?"":"none",this.surferWaveHostEl.style.display=e==="surfer"?"":"none";const t=n=>{const s=this.getActiveProject();if(s&&n){const r=this.runtimeStates.get(s.id);n.setData((r==null?void 0:r.vcd)??Tt,!1),r&&r.vcd&&r.vcd.signals.length>0&&(e==="surfer"&&r.surferView&&this.surferViewer?this.surferViewer.restoreViewState(r.surferView):e==="classic"&&r.classicView&&this.classicViewer&&this.classicViewer.restoreViewState(r.classicView))}n==null||n.setRadix(this.currentRadix),requestAnimationFrame(()=>{this.isConnected&&(n==null||n.redraw())})};e==="classic"&&!this.classicViewer?this.ensureClassicViewer().then(n=>{this.viewerMode==="classic"&&n&&t(n)}):t(this.getActiveViewer()),this.debugLog(`Switched waveform viewer to ${e}`)}setViewerData(e,t=!1){var s,r;(s=this.classicViewer)==null||s.setData(e,t),(r=this.surferViewer)==null||r.setData(e,t);const n=e.signals.length>0;this.exportWaveJsonBtn&&(this.exportWaveJsonBtn.disabled=!n),this.exportWaveCsvBtn&&(this.exportWaveCsvBtn.disabled=!n)}debugLog(e){this.debugMode&&(this.consoleLines.push(`[debug] ${e}`),this.syncActiveRuntimeState(),this.renderConsole())}isFileUnsaved(e){return e.content!==e.savedContent}recomputeProjectDirty(e){e.dirty=this.dirtyStructureProjects.has(e.id)||e.files.some(t=>this.isFileUnsaved(t))}persistWorkspaceToStorage(){if(!this.isFullMode||this.isInlineEmbed)return!0;try{const e=this.projects.map(n=>({...n,files:n.files.map(s=>s.savedContent===s.content?{id:s.id,name:s.name,category:s.category,lang:s.lang,content:s.content}:s)})),t={activeProjectId:this.activeProjectId,projects:e};return window.localStorage.setItem(an,JSON.stringify(t)),!0}catch{return!1}}restoreWorkspaceFromStorage(){var e;try{const t=window.localStorage.getItem(an);if(!t)return!1;const n=JSON.parse(t);if(!n||!Array.isArray(n.projects)||n.projects.length===0)return!1;const s=[];for(const r of n.projects){if(!r||typeof r.id!="string"||!Array.isArray(r.files))continue;const l=r.files.filter(d=>!!(d&&typeof d.id=="string"&&typeof d.name=="string")).map(d=>{const h=typeof d.content=="string"?d.content:"",u=typeof d.savedContent=="string"?d.savedContent:h,g=d.category==="sources"||d.category==="tests"||d.category==="docs"?d.category:"sources",v=d.lang==="vhdl"||d.lang==="verilog"||d.lang==="systemverilog"||d.lang==="python"||d.lang==="markdown"||d.lang==="json"||d.lang==="text"?d.lang:fe(d.name,r.defaultLang??"vhdl");return{id:d.id,name:d.name,category:g,lang:v,content:h,savedContent:u}}),a=r.defaultLang==="vhdl"||r.defaultLang==="verilog"||r.defaultLang==="systemverilog"?r.defaultLang:"vhdl",c=l.some(d=>d.id===r.activeFileId)?r.activeFileId:((e=l[0])==null?void 0:e.id)??"";s.push({id:r.id,name:typeof r.name=="string"&&r.name.trim()?r.name:"project",defaultLang:a,files:l,activeFileId:c,dirty:l.some(d=>d.content!==d.savedContent),templateId:typeof r.templateId=="string"?r.templateId:void 0})}return s.length===0?!1:(this.projects=s,this.activeProjectId=n.activeProjectId&&s.some(r=>r.id===n.activeProjectId)?n.activeProjectId:s[0].id,!0)}catch{return!1}}saveActiveProject(){const e=this.getActiveProject();if(!e)return;this.saveCurrentEditorToActiveFile();const t=this.getActiveFile(),n=e.dirty||e.files.some(l=>this.isFileUnsaved(l));for(const l of e.files)l.savedContent=l.content;n&&e.templateId&&delete e.templateId,this.dirtyStructureProjects.delete(e.id),this.recomputeProjectDirty(e);const s=this.persistWorkspaceToStorage();this.renderProjectTabs(),this.renderSidebar(),this.updateEditorHeader();const r=t?t.name:e.name;this.consoleLines.push(s?`[save] Saved ${r}`:`[save] Saved ${r} in memory (browser localStorage quota exceeded).`),this.syncActiveRuntimeState(),this.renderConsole(),this.debugLog(`Saved project "${e.name}" (${e.files.length} files, active=${r})`)}getActiveProject(){return this.activeProjectId?this.projects.find(e=>e.id===this.activeProjectId)??null:null}getActiveFile(){const e=this.getActiveProject();return e?e.files.find(t=>t.id===e.activeFileId)??e.files[0]??null:null}saveCurrentEditorToActiveFile(){const e=this.getActiveProject(),t=this.getActiveFile();if(!e||!t||!this.editor)return;t.content=this.editor.state.doc.toString();const n=this.editor.state.selection.main,s=this.editorViewStates.get(e.id,t.id,t.content.length),r=this.editorHostEl.style.display!=="none",l=this.editor.scrollDOM;this.editorViewStates.save(e.id,t.id,{anchor:n.anchor,head:n.head,scrollTop:r?l.scrollTop:(s==null?void 0:s.scrollTop)??0,scrollLeft:r?l.scrollLeft:(s==null?void 0:s.scrollLeft)??0})}deduplicateProjectName(e){const t=e.trim()||"untitled_project",n=new Set(this.projects.map(r=>r.name));if(!n.has(t))return t;let s=2;for(;n.has(`${t} (${s})`);)s+=1;return`${t} (${s})`}deduplicateFileName(e,t,n){const s=n.trim().replace(/^[/\\]+/,"").replace(/[/\\]+/g,"_").replace(/^\.+$/,"");if(!s)return"";const r=new Set(e.files.filter(u=>u.category===t).map(u=>u.name.toLowerCase()));if(!r.has(s.toLowerCase()))return s;const l=s.lastIndexOf("."),a=l>0?s.slice(0,l):s,c=l>0?s.slice(l):"";let d=2,h=`${a}_${d}${c}`;for(;r.has(h.toLowerCase());)d+=1,h=`${a}_${d}${c}`;return h}renderShell(e){this.innerHTML="";const t=document.createElement("div");t.className=e?"hdl-pg-shell hdl-pg-compact":"hdl-pg-shell",this.fileInputEl=document.createElement("input"),this.fileInputEl.type="file",this.fileInputEl.multiple=!0,this.fileInputEl.accept=".vhd,.vhdl,.v,.sv,.py,.md,.markdown,.json,.wavedrom,.txt",this.fileInputEl.style.display="none",this.fileInputEl.addEventListener("change",()=>{this.handleFileImport()});const n=document.createElement("div");n.className="hdl-pg-projbar",this.projTabsEl=document.createElement("div"),this.projTabsEl.className="hdl-pg-projtabs";const s=document.createElement("div");s.className="hdl-pg-proj-actions";const r=document.createElement("button");r.type="button",r.className="hdl-pg-btn",r.textContent="+ New Project",r.addEventListener("click",()=>this.toggleNewProjectBar()),this.loadExampleSelect=this.createLoadExampleSelect(),s.append(r,this.loadExampleSelect),n.append(this.projTabsEl,s),this.newProjBarEl=document.createElement("div"),this.newProjBarEl.className="hdl-pg-newproj-bar";const l=document.createElement("span");l.textContent="Project:",this.newProjNameInput=document.createElement("input"),this.newProjNameInput.type="text",this.newProjNameInput.className="hdl-pg-input",this.newProjNameInput.placeholder="my_design",this.newProjNameInput.addEventListener("keydown",P=>{P.key==="Enter"?(P.preventDefault(),P.stopPropagation(),this.confirmNewProject()):P.key==="Escape"&&(P.preventDefault(),P.stopPropagation(),this.toggleNewProjectBar(!1))}),this.newProjLangSelect=document.createElement("select"),this.newProjLangSelect.className="hdl-pg-select",this.newProjLangSelect.setAttribute("aria-label","New Project Language"),this.newProjLangSelect.addEventListener("keydown",P=>{P.key==="Enter"?(P.preventDefault(),P.stopPropagation(),this.confirmNewProject()):P.key==="Escape"&&(P.preventDefault(),P.stopPropagation(),this.toggleNewProjectBar(!1))});for(const[P,it]of[["vhdl","VHDL"],["systemverilog","SystemVerilog"],["verilog","Verilog"]]){const W=document.createElement("option");W.value=P,W.textContent=it,this.newProjLangSelect.appendChild(W)}const a=document.createElement("button");a.type="button",a.className="hdl-pg-btn hdl-pg-btn-primary",a.textContent="Create",a.addEventListener("mousedown",P=>P.preventDefault()),a.addEventListener("click",P=>{P.preventDefault(),this.confirmNewProject()});const c=document.createElement("button");c.type="button",c.className="hdl-pg-btn",c.textContent="Cancel",c.addEventListener("click",()=>this.toggleNewProjectBar(!1)),this.newProjBarEl.append(l,this.newProjNameInput,this.newProjLangSelect,a,c),this.toolbarEl=document.createElement("div"),this.toolbarEl.className=this.sidebarOpen?"hdl-pg-toolbar":"hdl-pg-toolbar hdl-pg-sidebar-collapsed",this.tbSidebarEl=document.createElement("div"),this.tbSidebarEl.className="hdl-pg-tb-cell hdl-pg-tb-sidebar",this.tbEditorEl=document.createElement("div"),this.tbEditorEl.className="hdl-pg-tb-cell hdl-pg-tb-editor",this.tbOutputEl=document.createElement("div"),this.tbOutputEl.className="hdl-pg-tb-cell hdl-pg-tb-output",this.filesToggleBtn=document.createElement("button"),this.filesToggleBtn.type="button",this.filesToggleBtn.className=this.sidebarOpen?"hdl-pg-btn hdl-pg-active":"hdl-pg-btn",this.filesToggleBtn.textContent="Files",this.filesToggleBtn.title="Toggle File Browser Sidebar",this.filesToggleBtn.addEventListener("click",()=>this.toggleSidebar()),this.runBtn=document.createElement("button"),this.runBtn.type="button",this.runBtn.className="hdl-pg-btn hdl-pg-btn-primary",this.runBtn.textContent="Run Stimulus",this.runBtn.title="Run simulation using WaveJSON stimulus (tests/stimulus.json)",this.runBtn.addEventListener("click",()=>this.runSimulation({allowAutoGenerate:!0})),this.synthBtn=document.createElement("button"),this.synthBtn.type="button",this.synthBtn.className="hdl-pg-btn",this.synthBtn.textContent="Yosys Synth",this.synthBtn.addEventListener("click",()=>void this.runSynthesis()),this.exportBtn=document.createElement("button"),this.exportBtn.type="button",this.exportBtn.className="hdl-pg-btn",this.exportBtn.textContent="Export ZIP",this.exportBtn.addEventListener("click",()=>this.handleExportZip()),this.debugBtn=document.createElement("button"),this.debugBtn.type="button",this.debugBtn.className=this.debugMode?"hdl-pg-btn hdl-pg-active":"hdl-pg-btn",this.debugBtn.textContent="Verbose",this.debugBtn.title="Toggle verbose output in Console",this.debugBtn.addEventListener("click",()=>this.toggleDebugMode()),this.tbEditorLeftEl=document.createElement("div"),this.tbEditorLeftEl.className="hdl-pg-tb-left",this.tbEditorLeftEl.append(this.runBtn,this.synthBtn),this.tbEditorRightEl=document.createElement("div"),this.tbEditorRightEl.className="hdl-pg-tb-right",this.tbEditorRightEl.append(this.exportBtn),this.tbEditorEl.append(this.tbEditorLeftEl,this.tbEditorRightEl),this.outputTabControls=new Map;const d=document.createElement("div");d.className="hdl-pg-tab-controls hdl-pg-wave-controls";const h=document.createElement("div");h.className="hdl-pg-tb-left";const u=document.createElement("div");u.className="hdl-pg-tb-right",this.probesToggleBtn=document.createElement("button"),this.probesToggleBtn.type="button",this.probesToggleBtn.className=this.probesOpen?"hdl-pg-btn hdl-pg-active":"hdl-pg-btn",this.probesToggleBtn.textContent="Probes",this.probesToggleBtn.title="Toggle Signal Probes Panel for Selected Test",this.probesToggleBtn.addEventListener("click",()=>this.toggleProbesPanel());const g=document.createElement("div");g.className="hdl-pg-segmented",this.viewerButtons=new Map;for(const[P,it]of[["classic","Classic"],["surfer","Advanced"]]){const W=document.createElement("button");W.type="button",W.className=P===this.viewerMode?"hdl-pg-btn hdl-pg-active":"hdl-pg-btn",W.textContent=it,W.title=P==="surfer"?"Switch to Advanced waveform viewer":"Switch to Classic waveform viewer",W.addEventListener("click",()=>this.setViewerMode(P)),this.viewerButtons.set(P,W),g.appendChild(W)}const v=document.createElement("div");v.className="hdl-pg-segmented",this.radixButtons=new Map;for(const P of["hex","dec","bin"]){const it=document.createElement("button");it.type="button",it.className=P===this.currentRadix?"hdl-pg-btn hdl-pg-active":"hdl-pg-btn",it.textContent=P.toUpperCase(),it.addEventListener("click",()=>this.setRadix(P)),this.radixButtons.set(P,it),v.appendChild(it)}const m=document.createElement("div");m.className="hdl-pg-segmented";const x=document.createElement("button");x.type="button",x.className="hdl-pg-btn",x.textContent="+",x.title="Zoom In",x.addEventListener("click",()=>{var P;return(P=this.getActiveViewer())==null?void 0:P.zoomIn()});const S=document.createElement("button");S.type="button",S.className="hdl-pg-btn",S.textContent="-",S.title="Zoom Out",S.addEventListener("click",()=>{var P;return(P=this.getActiveViewer())==null?void 0:P.zoomOut()});const b=document.createElement("button");b.type="button",b.className="hdl-pg-btn",b.textContent="Fit",b.title="Zoom Fit",b.addEventListener("click",()=>{var P;return(P=this.getActiveViewer())==null?void 0:P.zoomFit()}),m.append(x,S,b);const w=document.createElement("div");w.className="hdl-pg-segmented",this.exportWaveJsonBtn=document.createElement("button"),this.exportWaveJsonBtn.type="button",this.exportWaveJsonBtn.className="hdl-pg-btn",this.exportWaveJsonBtn.textContent="WaveJSON",this.exportWaveJsonBtn.title="Export displayed waveforms as WaveJSON (.json)",this.exportWaveJsonBtn.disabled=!0,this.exportWaveJsonBtn.addEventListener("click",()=>this.handleExportWaveforms("wavejson")),this.exportWaveCsvBtn=document.createElement("button"),this.exportWaveCsvBtn.type="button",this.exportWaveCsvBtn.className="hdl-pg-btn",this.exportWaveCsvBtn.textContent="CSV",this.exportWaveCsvBtn.title="Export displayed waveforms as CSV (.csv)",this.exportWaveCsvBtn.disabled=!0,this.exportWaveCsvBtn.addEventListener("click",()=>this.handleExportWaveforms("csv")),w.append(this.exportWaveJsonBtn,this.exportWaveCsvBtn),h.append(this.probesToggleBtn,g,v),u.append(m,w),d.append(h,u),this.outputTabControls.set("waveforms",d);const p=document.createElement("div");p.className="hdl-pg-tab-controls hdl-pg-console-controls";const k=document.createElement("div");k.className="hdl-pg-tb-left";const E=document.createElement("div");E.className="hdl-pg-tb-right",this.consoleAutoScrollBtn=document.createElement("button"),this.consoleAutoScrollBtn.type="button",this.consoleAutoScrollBtn.className=this.consoleAutoScroll?"hdl-pg-btn hdl-pg-active":"hdl-pg-btn",this.consoleAutoScrollBtn.textContent="Auto-scroll",this.consoleAutoScrollBtn.title="Toggle automatic scrolling to latest console output",this.consoleAutoScrollBtn.addEventListener("click",()=>this.toggleConsoleAutoScroll()),this.consoleCopyBtn=document.createElement("button"),this.consoleCopyBtn.type="button",this.consoleCopyBtn.className="hdl-pg-btn",this.consoleCopyBtn.textContent="Copy Log",this.consoleCopyBtn.title="Copy console output to clipboard",this.consoleCopyBtn.addEventListener("click",()=>void this.handleCopyConsole()),this.consoleDownloadBtn=document.createElement("button"),this.consoleDownloadBtn.type="button",this.consoleDownloadBtn.className="hdl-pg-btn",this.consoleDownloadBtn.textContent="Download Log",this.consoleDownloadBtn.title="Download console output (.log)",this.consoleDownloadBtn.addEventListener("click",()=>this.handleDownloadConsole()),this.consoleClearBtn=document.createElement("button"),this.consoleClearBtn.type="button",this.consoleClearBtn.className="hdl-pg-btn",this.consoleClearBtn.textContent="Clear",this.consoleClearBtn.title="Clear console output for active project",this.consoleClearBtn.addEventListener("click",()=>this.handleClearConsole()),k.append(this.debugBtn,this.consoleAutoScrollBtn,this.consoleCopyBtn),E.append(this.consoleDownloadBtn,this.consoleClearBtn),p.append(k,E),this.outputTabControls.set("console",p);const y=document.createElement("div");y.className="hdl-pg-tab-controls hdl-pg-diag-controls";const C=document.createElement("div");C.className="hdl-pg-tb-left";const R=document.createElement("div");R.className="hdl-pg-tb-right";const Y=document.createElement("div");Y.className="hdl-pg-segmented",this.diagFilterButtons=new Map;for(const[P,it]of[["all","All"],["error","Errors"],["warning","Warnings"]]){const W=document.createElement("button");W.type="button",W.className=P===this.diagFilter?"hdl-pg-btn hdl-pg-active":"hdl-pg-btn",W.textContent=it,W.title=`Show ${it.toLowerCase()} diagnostics`,W.addEventListener("click",()=>this.setDiagFilter(P)),this.diagFilterButtons.set(P,W),Y.appendChild(W)}const G=document.createElement("button");G.type="button",G.className="hdl-pg-btn",G.textContent="Re-lint",G.title="Run static linter across project files now",G.addEventListener("click",()=>{if(this.runDiagnosticsNow(),this.editor)try{Ut(this.editor)}catch{}}),this.diagCopyBtn=document.createElement("button"),this.diagCopyBtn.type="button",this.diagCopyBtn.className="hdl-pg-btn",this.diagCopyBtn.textContent="Copy",this.diagCopyBtn.title="Copy diagnostics report to clipboard",this.diagCopyBtn.addEventListener("click",()=>void this.handleCopyDiagnostics()),C.append(Y),R.append(G,this.diagCopyBtn),y.append(C,R),this.outputTabControls.set("diagnostics",y);const I=document.createElement("div");I.className="hdl-pg-tab-controls hdl-pg-tests-controls";const T=document.createElement("div");T.className="hdl-pg-tb-left";const L=document.createElement("div");L.className="hdl-pg-tb-right",this.testsRunAllToolbarBtn=document.createElement("button"),this.testsRunAllToolbarBtn.type="button",this.testsRunAllToolbarBtn.className="hdl-pg-btn hdl-pg-btn-primary",this.testsRunAllToolbarBtn.textContent="Run All",this.testsRunAllToolbarBtn.title="Run all discovered tests in this project",this.testsRunAllToolbarBtn.addEventListener("click",()=>this.runAllProjectTests());const $=document.createElement("div");$.className="hdl-pg-segmented",this.testFilterButtons=new Map;for(const[P,it]of[["all","All"],["fail","Failed"]]){const W=document.createElement("button");W.type="button",W.className=P===this.testFilter?"hdl-pg-btn hdl-pg-active":"hdl-pg-btn",W.textContent=it,W.title=P==="fail"?"Show only failing tests":"Show all discovered tests",W.addEventListener("click",()=>this.setTestFilter(P)),this.testFilterButtons.set(P,W),$.appendChild(W)}this.testsResetBtn=document.createElement("button"),this.testsResetBtn.type="button",this.testsResetBtn.className="hdl-pg-btn",this.testsResetBtn.textContent="Reset Results",this.testsResetBtn.title="Clear test pass/fail results for this project",this.testsResetBtn.addEventListener("click",()=>this.handleResetTestResults()),T.append(this.testsRunAllToolbarBtn,$),L.append(this.testsResetBtn),I.append(T,L),this.outputTabControls.set("tests",I),this.tbOutputEl.append(d,p,y,I),this.toolbarEl.append(this.tbSidebarEl,this.tbEditorEl,this.tbOutputEl),this.syncToolbarLayoutForSidebar(),this.syncOutputTabControlsVisibility();const q=this.toolbarEl,X=document.createElement("div");X.className="hdl-pg-body",this.workspaceEl=document.createElement("div"),this.workspaceEl.className=this.sidebarOpen?"hdl-pg-workspace":"hdl-pg-workspace hdl-pg-sidebar-collapsed",this.sidebarEl=document.createElement("div"),this.sidebarEl.className="hdl-pg-sidebar";const J=document.createElement("div");J.className="hdl-pg-editor-pane";const M=document.createElement("div");M.className="hdl-pg-editor-hdr",this.editorFilePathEl=document.createElement("span"),this.editorFilePathEl.className="hdl-pg-editor-filepath";const B=document.createElement("div");B.className="hdl-pg-editor-meta",this.mdPreviewToggleBtn=document.createElement("button"),this.mdPreviewToggleBtn.type="button",this.mdPreviewToggleBtn.className="hdl-pg-mini-btn",this.mdPreviewToggleBtn.textContent="Preview",this.mdPreviewToggleBtn.style.display="none",this.mdPreviewToggleBtn.addEventListener("click",()=>this.toggleMarkdownPreview()),this.wdPreviewToggleBtn=document.createElement("button"),this.wdPreviewToggleBtn.type="button",this.wdPreviewToggleBtn.className="hdl-pg-mini-btn",this.wdPreviewToggleBtn.textContent="Live Preview",this.wdPreviewToggleBtn.title="Toggle live WaveDrom timing diagram preview",this.wdPreviewToggleBtn.style.display="none",this.wdPreviewToggleBtn.addEventListener("click",()=>this.toggleWaveDromPreview()),this.rtlDiagramToggleBtn=document.createElement("button"),this.rtlDiagramToggleBtn.type="button",this.rtlDiagramToggleBtn.className="hdl-pg-mini-btn",this.rtlDiagramToggleBtn.textContent="Diagram",this.rtlDiagramToggleBtn.title="Toggle lazy RTL schematic diagram preview",this.rtlDiagramToggleBtn.style.display="none",this.rtlDiagramToggleBtn.addEventListener("click",()=>this.toggleRtlDiagramPreview()),this.indentBadgeEl=document.createElement("span"),this.indentBadgeEl.className="hdl-pg-indent-badge",this.indentBadgeEl.textContent=Yt(this.currentIndent),this.saveBtn=document.createElement("button"),this.saveBtn.type="button",this.saveBtn.className="hdl-pg-mini-btn",this.saveBtn.textContent="Save",this.saveBtn.title="Save project changes (Ctrl+S / Cmd+S)",this.saveBtn.addEventListener("click",()=>this.saveActiveProject()),B.append(this.mdPreviewToggleBtn,this.wdPreviewToggleBtn,this.rtlDiagramToggleBtn,this.indentBadgeEl,this.saveBtn),M.append(this.editorFilePathEl,B),this.editorHostEl=document.createElement("div"),this.editorHostEl.className="hdl-pg-editor-host",this.editorHostEl.dataset.role="editor",this.mdPreviewEl=document.createElement("div"),this.mdPreviewEl.className="hdl-pg-md-preview",this.wdPreviewEl=document.createElement("div"),this.wdPreviewEl.className="hdl-pg-wd-preview";const _=document.createElement("div");_.className="hdl-pg-wd-preview-hdr";const D=document.createElement("span");D.className="hdl-pg-wd-preview-title",D.textContent="WAVEDROM PREVIEW",this.wdPreviewMetaEl=document.createElement("span"),this.wdPreviewMetaEl.className="hdl-pg-wd-preview-meta",_.append(D,this.wdPreviewMetaEl),this.wdPreviewErrorEl=document.createElement("div"),this.wdPreviewErrorEl.className="hdl-pg-wd-error",this.wdPreviewBodyEl=document.createElement("div"),this.wdPreviewBodyEl.className="hdl-pg-wd-preview-body",this.wdPreviewEl.append(_,this.wdPreviewErrorEl,this.wdPreviewBodyEl),this.rtlDiagramEl=document.createElement("div"),this.rtlDiagramEl.className="hdl-pg-rtl-preview";const N=document.createElement("div");N.className="hdl-pg-rtl-preview-hdr";const z=document.createElement("div");z.className="hdl-pg-rtl-preview-left";const K=document.createElement("span");K.className="hdl-pg-wd-preview-title",K.textContent="RTL DIAGRAM";const st=document.createElement("div");st.className="hdl-pg-rtl-mode-seg",this.rtlDiagramModeButtons=new Map;const Z=[["block","Block","Static RTL process and port block diagram"],["logic","Logic","AST-lowered logic elements (DFF, MUX, ALU, gates) for VHDL/SV/Verilog"],["yosys-rtl","Yosys RTL","YoWASP Yosys synthesized RTL cells (Verilog/SV)"],["yosys-gates","Yosys Gates","YoWASP Yosys synthesized logic gates (Verilog/SV)"]];for(const[P,it,W]of Z){const wt=document.createElement("button");wt.type="button",wt.className=P===this.rtlDiagramMode?"hdl-pg-mini-btn hdl-pg-active":"hdl-pg-mini-btn",wt.textContent=it,wt.title=W,wt.addEventListener("click",()=>this.setRtlDiagramMode(P)),this.rtlDiagramModeButtons.set(P,wt),st.appendChild(wt)}z.append(K,st);const A=document.createElement("div");A.className="hdl-pg-rtl-preview-actions",this.rtlStyleWrapEl=document.createElement("div"),this.rtlStyleWrapEl.className="hdl-pg-rtl-style-wrap",this.rtlStyleBtn=document.createElement("button"),this.rtlStyleBtn.type="button",this.rtlStyleBtn.className="hdl-pg-mini-btn",this.rtlStyleBtn.textContent="Style",this.rtlStyleBtn.title="Diagram symbol standard and wire routing style options",this.rtlStyleBtn.setAttribute("aria-haspopup","menu"),this.rtlStyleBtn.setAttribute("aria-expanded","false"),this.rtlStyleBtn.addEventListener("click",P=>{P.stopPropagation(),this.toggleRtlStyleMenu()}),this.rtlStyleMenuEl=document.createElement("div"),this.rtlStyleMenuEl.className="hdl-pg-rtl-style-menu",this.rtlStyleMenuEl.setAttribute("role","menu"),this.rtlStyleMenuEl.addEventListener("mousedown",P=>P.stopPropagation());const Q=document.createElement("div");Q.className="hdl-pg-rtl-style-sec";const tt=document.createElement("span");tt.className="hdl-pg-rtl-style-lbl",tt.textContent="SYMBOLS";const H=document.createElement("div");H.className="hdl-pg-rtl-style-seg",this.rtlSymbolStdButtons=new Map;for(const[P,it,W]of[["ansi","ANSI / IEEE 91","ANSI/IEEE Std 91 distinctive logic gate shapes"],["iec","IEC 60617","IEC 60617 rectangular qualifying logic symbols"]]){const wt=document.createElement("button");wt.type="button",wt.className=P===this.rtlSymbolStandard?"hdl-pg-mini-btn hdl-pg-active":"hdl-pg-mini-btn",wt.textContent=it,wt.title=W,wt.addEventListener("click",()=>this.setRtlSymbolStandard(P)),this.rtlSymbolStdButtons.set(P,wt),H.appendChild(wt)}Q.append(tt,H);const O=document.createElement("div");O.className="hdl-pg-rtl-style-sec";const at=document.createElement("span");at.className="hdl-pg-rtl-style-lbl",at.textContent="WIRES & DISPLAY";const lt=document.createElement("label");lt.className="hdl-pg-rtl-style-check",this.rtlClkRstCheckbox=document.createElement("input"),this.rtlClkRstCheckbox.type="checkbox",this.rtlClkRstCheckbox.checked=this.rtlShowClkRstWires,this.rtlClkRstCheckbox.addEventListener("change",()=>this.toggleRtlDiagramClkRst());const St=document.createElement("span");St.textContent="Global Clk/Rst Wires",lt.append(this.rtlClkRstCheckbox,St);const F=document.createElement("label");F.className="hdl-pg-rtl-style-check",this.rtlLineHopsCheckbox=document.createElement("input"),this.rtlLineHopsCheckbox.type="checkbox",this.rtlLineHopsCheckbox.checked=this.rtlLineHops,this.rtlLineHopsCheckbox.addEventListener("change",()=>this.toggleRtlLineHops());const rt=document.createElement("span");rt.textContent="Line Hops",F.append(this.rtlLineHopsCheckbox,rt),O.append(at,lt,F),this.rtlStyleMenuEl.append(Q,O),this.rtlStyleWrapEl.append(this.rtlStyleBtn,this.rtlStyleMenuEl),document.addEventListener("mousedown",this.onDocumentMouseDown);const U=document.createElement("div");U.className="hdl-pg-rtl-mode-seg";const j=document.createElement("button");j.type="button",j.className="hdl-pg-mini-btn",j.textContent="+",j.title="Zoom in diagram",j.addEventListener("click",()=>this.zoomRtlDiagramBy(1.25));const et=document.createElement("button");et.type="button",et.className="hdl-pg-mini-btn",et.textContent="-",et.title="Zoom out diagram",et.addEventListener("click",()=>this.zoomRtlDiagramBy(.8));const ot=document.createElement("button");ot.type="button",ot.className="hdl-pg-mini-btn",ot.textContent="Fit",ot.title="Fit diagram to viewport",ot.addEventListener("click",()=>this.fitRtlDiagramView()),U.append(j,et,ot),this.rtlDiagramExpandBtn=document.createElement("button"),this.rtlDiagramExpandBtn.type="button",this.rtlDiagramExpandBtn.className="hdl-pg-mini-btn",this.rtlDiagramExpandBtn.textContent="Expand",this.rtlDiagramExpandBtn.title="Toggle full-pane diagram view",this.rtlDiagramExpandBtn.addEventListener("click",()=>this.toggleRtlDiagramExpanded()),this.rtlDiagramMetaEl=document.createElement("span"),this.rtlDiagramMetaEl.className="hdl-pg-wd-preview-meta",this.rtlDiagramExportBtn=document.createElement("button"),this.rtlDiagramExportBtn.type="button",this.rtlDiagramExportBtn.className="hdl-pg-mini-btn",this.rtlDiagramExportBtn.textContent="Export SVG",this.rtlDiagramExportBtn.title="Download RTL schematic as SVG",this.rtlDiagramExportBtn.disabled=!0,this.rtlDiagramExportBtn.addEventListener("click",()=>this.handleExportRtlDiagramSvg()),A.append(this.rtlStyleWrapEl,U,this.rtlDiagramExpandBtn,this.rtlDiagramMetaEl,this.rtlDiagramExportBtn),N.append(z,A),this.rtlDiagramBodyEl=document.createElement("div"),this.rtlDiagramBodyEl.className="hdl-pg-rtl-preview-body",this.rtlDiagramStageEl=document.createElement("div"),this.rtlDiagramStageEl.className="hdl-pg-rtl-stage",this.rtlDiagramBodyEl.appendChild(this.rtlDiagramStageEl),this.rtlDiagramBodyEl.addEventListener("wheel",P=>{if(!this.rtlDiagramStageEl.querySelector("svg.hdl-pg-rtl-svg"))return;P.preventDefault();const it=this.rtlDiagramBodyEl.getBoundingClientRect(),W=P.deltaY<0?1.15:1/1.15;this.zoomRtlDiagramAt(W,P.clientX-it.left,P.clientY-it.top)},{passive:!1}),this.rtlDiagramBodyEl.addEventListener("mousedown",P=>{P.button!==0||!this.rtlDiagramStageEl.querySelector("svg.hdl-pg-rtl-svg")||(this.rtlDiagramDragging=!0,this.rtlDiagramDragStartX=P.clientX,this.rtlDiagramDragStartY=P.clientY,this.rtlDiagramDragOrigX=this.rtlDiagramPanX,this.rtlDiagramDragOrigY=this.rtlDiagramPanY,this.rtlDiagramBodyEl.classList.add("hdl-pg-grabbing"))}),this.rtlDiagramBodyEl.addEventListener("touchstart",P=>{if(P.touches.length!==1||!this.rtlDiagramStageEl.querySelector("svg.hdl-pg-rtl-svg"))return;const it=P.touches[0];this.rtlDiagramDragging=!0,this.rtlDiagramDragStartX=it.clientX,this.rtlDiagramDragStartY=it.clientY,this.rtlDiagramDragOrigX=this.rtlDiagramPanX,this.rtlDiagramDragOrigY=this.rtlDiagramPanY,this.rtlDiagramBodyEl.classList.add("hdl-pg-grabbing")},{passive:!0}),this.rtlDiagramBodyEl.addEventListener("touchmove",P=>{if(!this.rtlDiagramDragging||P.touches.length!==1)return;P.preventDefault();const it=P.touches[0];this.rtlDiagramPanX=this.rtlDiagramDragOrigX+(it.clientX-this.rtlDiagramDragStartX),this.rtlDiagramPanY=this.rtlDiagramDragOrigY+(it.clientY-this.rtlDiagramDragStartY),this.applyRtlDiagramTransform()},{passive:!1}),this.rtlDiagramBodyEl.addEventListener("touchend",()=>{this.rtlDiagramDragging&&(this.rtlDiagramDragging=!1,this.rtlDiagramBodyEl.classList.remove("hdl-pg-grabbing"))},{passive:!0}),window.addEventListener("mousemove",this.onRtlDiagramMouseMove),window.addEventListener("mouseup",this.onRtlDiagramMouseUp),this.rtlDiagramEl.append(N,this.rtlDiagramBodyEl),J.append(M,this.editorHostEl,this.mdPreviewEl,this.wdPreviewEl,this.rtlDiagramEl);const ct=document.createElement("div");ct.className="hdl-pg-output-pane";const ft=document.createElement("div");ft.className="hdl-pg-tabs",this.tabButtons=new Map,this.tabPanels=new Map;const pt=[["waveforms","Waveforms"],["console","Console"],["diagnostics","Diagnostics"],["tests","Tests"]];for(const[P,it]of pt){const W=document.createElement("button");W.type="button",W.className=P===this.activeTab?"hdl-pg-tab hdl-pg-active":"hdl-pg-tab",W.textContent=it,W.addEventListener("click",()=>this.setActiveTab(P)),this.tabButtons.set(P,W),ft.appendChild(W)}const ht=document.createElement("div");ht.className=this.activeTab==="waveforms"?"hdl-pg-panel hdl-pg-wave-panel hdl-pg-active":"hdl-pg-panel hdl-pg-wave-panel",this.probesPaneEl=document.createElement("div"),this.probesPaneEl.className=this.probesOpen?"hdl-pg-probes-pane hdl-pg-open":"hdl-pg-probes-pane";const kt=document.createElement("div");kt.className="hdl-pg-probes-hdr";const Ht=document.createElement("div");Ht.className="hdl-pg-probes-hdr-top";const _t=document.createElement("span");_t.className="hdl-pg-section-title",_t.textContent="PROBES",this.probesCountEl=document.createElement("span"),this.probesCountEl.className="hdl-pg-test-count",this.probesCountEl.textContent="0/0",Ht.append(_t,this.probesCountEl),this.probesTestLabelEl=document.createElement("span"),this.probesTestLabelEl.className="hdl-pg-probes-test",this.probesTestLabelEl.textContent="No test selected";const Ft=document.createElement("div");Ft.className="hdl-pg-probes-actions";for(const[P,it]of[["all","All"],["ports","Ports"],["none","None"]]){const W=document.createElement("button");W.type="button",W.className="hdl-pg-mini-btn",W.textContent=it,W.addEventListener("click",()=>this.applyProbePreset(P)),Ft.appendChild(W)}this.probesFilterInput=document.createElement("input"),this.probesFilterInput.type="text",this.probesFilterInput.className="hdl-pg-probes-filter",this.probesFilterInput.placeholder="Filter signals...",this.probesFilterInput.setAttribute("aria-label","Filter probe signals"),this.probesFilterInput.addEventListener("input",()=>{this.probeFilterText=this.probesFilterInput.value.trim().toLowerCase(),this.renderProbesPanel()}),kt.append(Ht,this.probesTestLabelEl,Ft,this.probesFilterInput),this.probesBodyEl=document.createElement("div"),this.probesBodyEl.className="hdl-pg-probes-body",this.probesPaneEl.append(kt,this.probesBodyEl);const jt=document.createElement("div");jt.className="hdl-pg-wave-main",this.classicWaveHostEl=document.createElement("div"),this.classicWaveHostEl.className="hdl-pg-wave-host",this.classicWaveHostEl.style.display=this.viewerMode==="classic"?"":"none",this.surferWaveHostEl=document.createElement("div"),this.surferWaveHostEl.className="hdl-pg-wave-host",this.surferWaveHostEl.style.display=this.viewerMode==="surfer"?"":"none",jt.append(this.classicWaveHostEl,this.surferWaveHostEl),ht.append(this.probesPaneEl,jt),this.surferViewer=new Ws(this.surferWaveHostEl),this.surferViewer.setRadix(this.currentRadix),this.viewerMode==="classic"&&this.ensureClassicViewer().then(P=>{const it=this.getActiveProject();if(P&&it){const W=this.runtimeStates.get(it.id);W!=null&&W.vcd&&P.setData(W.vcd,!1)}});const Bt=document.createElement("div");Bt.className=this.activeTab==="console"?"hdl-pg-panel hdl-pg-active":"hdl-pg-panel",Bt.addEventListener("scroll",this.onConsoleScroll,{passive:!0}),this.consolePanel=Bt,this.consoleEl=document.createElement("pre"),this.consoleEl.className="hdl-pg-console",Bt.appendChild(this.consoleEl);const Vt=document.createElement("div");Vt.className=this.activeTab==="diagnostics"?"hdl-pg-panel hdl-pg-active":"hdl-pg-panel",this.diagEl=document.createElement("div"),Vt.appendChild(this.diagEl);const mt=document.createElement("div");mt.className=this.activeTab==="tests"?"hdl-pg-panel hdl-pg-active":"hdl-pg-panel",this.testOutputEl=document.createElement("div"),mt.appendChild(this.testOutputEl),this.tabPanels.set("waveforms",ht),this.tabPanels.set("console",Bt),this.tabPanels.set("diagnostics",Vt),this.tabPanels.set("tests",mt),ct.append(ft,ht,Bt,Vt,mt),this.workspaceEl.append(this.sidebarEl,J,ct),this.emptyStateEl=document.createElement("div"),this.emptyStateEl.className="hdl-pg-empty-state";const he=document.createElement("div");he.className="hdl-pg-empty-title",he.textContent="No open HDL projects";const ge=document.createElement("div");ge.className="hdl-pg-empty-sub",ge.textContent="Create a blank VHDL, SystemVerilog, or Verilog project or load a built-in example.";const pe=document.createElement("div");pe.className="hdl-pg-empty-actions";const zt=document.createElement("button");zt.type="button",zt.className="hdl-pg-btn hdl-pg-btn-primary",zt.textContent="+ New Project",zt.addEventListener("click",()=>this.toggleNewProjectBar(!0));const xn=this.createLoadExampleSelect();pe.append(zt,xn),this.emptyStateEl.append(he,ge,pe);const Gt=document.createElement("div");Gt.className="hdl-pg-mobile-nav",Gt.setAttribute("role","tablist"),Gt.setAttribute("aria-label","Workspace sections"),this.mobilePaneButtons=new Map;for(const[P,it]of[["files","Files"],["editor","Code"],["output","Output"]]){const W=document.createElement("button");W.type="button",W.role="tab",W.className=P===this.mobilePane?"hdl-pg-mobile-tab hdl-pg-active":"hdl-pg-mobile-tab",W.textContent=it,W.setAttribute("aria-selected",String(P===this.mobilePane)),W.addEventListener("click",()=>this.setMobilePane(P)),this.mobilePaneButtons.set(P,W),Gt.appendChild(W)}X.append(this.workspaceEl,this.emptyStateEl),this.shellEl=t,this.shellEl.setAttribute("data-mobile-pane",this.mobilePane),t.append(this.fileInputEl,n,this.newProjBarEl,q,Gt,X),this.appendChild(t)}createLoadExampleSelect(){const e=document.createElement("select");e.className="hdl-pg-select",e.setAttribute("aria-label","Load Example Project");const t=document.createElement("option");t.value="",t.textContent="Load Example",t.selected=!0,e.appendChild(t);for(const n of xe){const s=document.createElement("option");s.value=n.id,s.textContent=n.label,e.appendChild(s)}return e.addEventListener("change",()=>{const n=e.value;n&&(this.openExampleProject(n),e.value="")}),e}createIndentExtensions(e){return[Mn.of(e.useTabs?"	":" ".repeat(e.size)),Zt.tabSize.of(e.size)]}initEditor(e,t){const n=this.editorHostEl;if(!n)return;this.currentIndent=Le(e,t),this.indentBadgeEl.textContent=Yt(this.currentIndent);const s=Bn(c=>{const d=this.getActiveProject(),h=this.getActiveFile();if(!d)return this.diagnostics=[],this.syncActiveRuntimeState(),this.renderDiagnosticsPanel(),[];const u=performance.now(),g=this.lintProjectFiles(d,c.state.doc.toString()),v=(performance.now()-u).toFixed(2);return this.debugLog(`lint_project(${d.name}) -> ${g.length} diagnostics in ${v}ms`),this.diagnostics=g,this.syncActiveRuntimeState(),this.renderDiagnosticsPanel(),!h||!Lt(h.lang)&&!this.isWaveJsonFile(h)?[]:g.filter(x=>x.fileId===h.id).map(x=>{const S=Math.min(Math.max(1,x.line),c.state.doc.lines),b=c.state.doc.line(S),w=Math.max(0,x.col-1),p=Math.min(b.from+w,b.to),k=Math.min(Math.max(p+1,b.to),c.state.doc.length);return{from:p,to:k,severity:x.severity,message:`[${x.code}] ${x.message}`}})},{delay:300}),r=Xt.updateListener.of(c=>{if(!c.docChanged||this.isSyncingEditor)return;const d=this.getActiveProject(),h=this.getActiveFile();if(!d||!h)return;const u=this.isFileUnsaved(h),g=d.dirty;if(h.content=c.state.doc.toString(),this.recomputeProjectDirty(d),g!==d.dirty&&(this.renderProjectTabs(),this.updateEditorHeader()),u!==this.isFileUnsaved(h)?(this.renderSidebar(),this.updateEditorHeader()):h.category==="tests"&&this.scheduleTestsListRefresh(),h.category==="sources"){const v=this.runtimeStates.get(d.id);v&&(v.portDirs=void 0,v.testVcds.clear())}this.isWaveJsonFile(h)?this.scheduleWaveDromPreviewRefresh():this.rtlDiagramOpen&&Lt(h.lang)&&this.scheduleRtlDiagramRefresh()}),l=Me.of([{key:"Mod-s",preventDefault:!0,run:()=>(this.saveActiveProject(),!0)}]),a=Zt.create({doc:e,extensions:[Pn(),Ln(),Dn(),$n(),An(),is(),l,Me.of([...Nn,...In,Rn]),this.langCompartment.of(De(t)),this.indentCompartment.of(this.createIndentExtensions(this.currentIndent)),this.readOnlyCompartment.of([Zt.readOnly.of(!this.getActiveFile()),Xt.editable.of(!!this.getActiveFile())]),os(),Fn(),s,r]});this.editor=new Xt({state:a,parent:n})}toggleDebugMode(){this.debugMode=!this.debugMode,this.debugBtn.classList.toggle("hdl-pg-active",this.debugMode),this.debugMode&&this.debugLog(`Debug mode enabled (engine=${this.bridge.isWasmActive()?"WASM: Blood":"JS"}, viewer=${this.viewerMode}, indent=${Yt(this.currentIndent)})`)}isWaveJsonFile(e){return!e||e.lang!=="json"&&!Ee(e.name)?!1:e.category==="tests"||Se(e.content)}toggleWaveDromPreview(e){this.wavePreviewOpen=e!==void 0?e:!this.wavePreviewOpen,this.refreshWaveDromPreview(),this.updateEditorHeader()}scheduleWaveDromPreviewRefresh(){this.wavePreviewTimer!==null&&window.clearTimeout(this.wavePreviewTimer),this.wavePreviewTimer=window.setTimeout(()=>{this.wavePreviewTimer=null,this.refreshWaveDromPreview()},80)}refreshWaveDromPreview(){if(!this.wdPreviewEl)return;const e=this.getActiveFile();if(!(this.isWaveJsonFile(e)&&this.wavePreviewOpen&&!this.markdownPreview)||!e){this.wdPreviewEl.classList.remove("hdl-pg-visible");return}this.wdPreviewEl.classList.add("hdl-pg-visible");const n=this.editor&&!this.isSyncingEditor?this.editor.state.doc.toString():e.content,s=se(n);if(!s.ok){const r=s.line?`L${s.line}${s.col?`:${s.col}`:""} `:"";this.wdPreviewErrorEl.textContent=`${r}${s.error}`,this.wdPreviewErrorEl.classList.add("hdl-pg-visible"),this.wdPreviewMetaEl.textContent="Syntax error",this.wdPreviewMetaEl.classList.add("hdl-pg-wd-meta-err");return}this.wdPreviewErrorEl.textContent="",this.wdPreviewErrorEl.classList.remove("hdl-pg-visible"),this.wdPreviewMetaEl.classList.remove("hdl-pg-wd-meta-err"),this.wdPreviewMetaEl.textContent=`${s.cycles} cycles | ${s.signals.length} signals | clk ${s.clkPeriodNs}ns`,Ts(s.doc,s.cycles,this.wdPreviewBodyEl)}scheduleTestsListRefresh(){this.testsRefreshTimer!==null&&window.clearTimeout(this.testsRefreshTimer),this.testsRefreshTimer=window.setTimeout(()=>{this.testsRefreshTimer=null;const e=this.getActiveProject();e&&this.renderTestsList(e)},200)}setRtlDiagramMode(e){const t=this.getActiveFile();t&&t.lang==="vhdl"&&(e==="yosys-rtl"||e==="yosys-gates")||(this.rtlDiagramMode=e,this.syncRtlDiagramModeButtons(t&&Lt(t.lang)?t.lang:null),this.rtlDiagramOpen&&this.refreshRtlDiagramPreview())}syncRtlDiagramModeButtons(e){if(!this.rtlDiagramModeButtons)return;const t=e==="vhdl";t&&(this.rtlDiagramMode==="yosys-rtl"||this.rtlDiagramMode==="yosys-gates")&&(this.rtlDiagramMode="logic"),this.rtlDiagramModeButtons.forEach((n,s)=>{const r=s==="yosys-rtl"||s==="yosys-gates";n.disabled=t&&r,n.title=t&&r?"YoWASP Yosys supports Verilog/SystemVerilog; use Logic mode for VHDL":s==="block"?"Static RTL process and port block diagram":s==="logic"?"AST-lowered logic elements (DFF, MUX, ALU, gates) for VHDL/SV/Verilog":s==="yosys-rtl"?"YoWASP Yosys synthesized RTL cells (Verilog/SV)":"YoWASP Yosys synthesized logic gates (Verilog/SV)",n.classList.toggle("hdl-pg-active",s===this.rtlDiagramMode)})}applyRtlDiagramTransform(){this.rtlDiagramStageEl&&(this.rtlDiagramStageEl.style.transform=`translate(${this.rtlDiagramPanX.toFixed(1)}px, ${this.rtlDiagramPanY.toFixed(1)}px) scale(${this.rtlDiagramScale.toFixed(3)})`)}zoomRtlDiagramAt(e,t,n){const s=Math.min(4,Math.max(.2,this.rtlDiagramScale*e)),r=s/this.rtlDiagramScale;this.rtlDiagramPanX=t-(t-this.rtlDiagramPanX)*r,this.rtlDiagramPanY=n-(n-this.rtlDiagramPanY)*r,this.rtlDiagramScale=s,this.applyRtlDiagramTransform()}zoomRtlDiagramBy(e){if(!this.rtlDiagramBodyEl)return;const t=this.rtlDiagramBodyEl.clientWidth/2,n=this.rtlDiagramBodyEl.clientHeight/2;this.zoomRtlDiagramAt(e,t,n)}fitRtlDiagramView(){if(!this.rtlDiagramBodyEl||!this.rtlDiagramStageEl)return;const e=this.rtlDiagramStageEl.querySelector("svg.hdl-pg-rtl-svg");if(!e){this.rtlDiagramScale=1,this.rtlDiagramPanX=0,this.rtlDiagramPanY=0,this.applyRtlDiagramTransform();return}const t=this.rtlDiagramBodyEl.clientWidth,n=this.rtlDiagramBodyEl.clientHeight,s=parseFloat(e.getAttribute("width")||"0")||e.getBoundingClientRect().width,r=parseFloat(e.getAttribute("height")||"0")||e.getBoundingClientRect().height;if(t<=0||n<=0||s<=0||r<=0){this.rtlDiagramScale=1,this.rtlDiagramPanX=8,this.rtlDiagramPanY=8,this.applyRtlDiagramTransform();return}const l=16,a=Math.min(1.2,Math.max(.2,Math.min((t-l)/s,(n-l)/r)));this.rtlDiagramScale=a,this.rtlDiagramPanX=Math.max(8,(t-s*a)/2),this.rtlDiagramPanY=Math.max(8,(n-r*a)/2),this.applyRtlDiagramTransform()}toggleRtlStyleMenu(e){var t,n,s;this.rtlStyleMenuOpen=e!==void 0?e:!this.rtlStyleMenuOpen,(t=this.rtlStyleMenuEl)==null||t.classList.toggle("hdl-pg-open",this.rtlStyleMenuOpen),(n=this.rtlStyleBtn)==null||n.classList.toggle("hdl-pg-active",this.rtlStyleMenuOpen),(s=this.rtlStyleBtn)==null||s.setAttribute("aria-expanded",String(this.rtlStyleMenuOpen))}setRtlSymbolStandard(e){var t;this.rtlSymbolStandard!==e&&(this.rtlSymbolStandard=e,(t=this.rtlSymbolStdButtons)==null||t.forEach((n,s)=>{n.classList.toggle("hdl-pg-active",s===e)}),this.rtlDiagramOpen&&this.rtlDiagramMode!=="block"&&this.refreshRtlDiagramPreview())}toggleRtlDiagramClkRst(){this.rtlShowClkRstWires=!this.rtlShowClkRstWires,this.rtlClkRstCheckbox&&(this.rtlClkRstCheckbox.checked=this.rtlShowClkRstWires),this.rtlDiagramOpen&&this.refreshRtlDiagramPreview()}toggleRtlLineHops(){this.rtlLineHops=!this.rtlLineHops,this.rtlLineHopsCheckbox&&(this.rtlLineHopsCheckbox.checked=this.rtlLineHops),this.rtlDiagramOpen&&this.refreshRtlDiagramPreview()}syncRtlDiagramExpandedLayout(){var t;const e=this.rtlDiagramOpen&&this.rtlDiagramExpanded&&!this.markdownPreview;(t=this.rtlDiagramEl)==null||t.classList.toggle("hdl-pg-expanded",e),this.rtlDiagramExpandBtn&&(this.rtlDiagramExpandBtn.textContent=e?"Split":"Expand",this.rtlDiagramExpandBtn.classList.toggle("hdl-pg-active",e)),!this.markdownPreview&&this.editorHostEl&&(this.editorHostEl.style.display=e?"none":"")}toggleRtlDiagramExpanded(e){this.rtlDiagramExpanded=e!==void 0?e:!this.rtlDiagramExpanded,this.syncRtlDiagramExpandedLayout(),requestAnimationFrame(()=>this.fitRtlDiagramView())}toggleRtlDiagramPreview(e){const t=this.getActiveFile();!t||!Lt(t.lang)?(this.rtlDiagramOpen=!1,this.rtlDiagramExpanded=!1):(this.rtlDiagramOpen=e!==void 0?e:!this.rtlDiagramOpen,this.rtlDiagramOpen||(this.rtlDiagramExpanded=!1)),this.syncRtlDiagramExpandedLayout(),this.updateEditorHeader()}scheduleRtlDiagramRefresh(){if(!this.rtlDiagramOpen)return;this.rtlDiagramTimer!==null&&window.clearTimeout(this.rtlDiagramTimer);const e=this.rtlDiagramMode==="yosys-rtl"||this.rtlDiagramMode==="yosys-gates"?450:160;this.rtlDiagramTimer=window.setTimeout(()=>{this.rtlDiagramTimer=null,this.refreshRtlDiagramPreview()},e)}renderRtlDiagramMessage(e,t){this.rtlDiagramMetaEl.textContent=e,this.rtlDiagramExportBtn.disabled=!0,this.rtlDiagramScale=1,this.rtlDiagramPanX=0,this.rtlDiagramPanY=0,this.applyRtlDiagramTransform(),this.rtlDiagramStageEl.innerHTML="";const n=document.createElement("div");n.className="hdl-pg-rtl-empty",n.textContent=t,this.rtlDiagramStageEl.appendChild(n)}async refreshRtlDiagramPreview(){var w;if(!this.rtlDiagramEl)return;const e=this.getActiveFile();if(!!!(e&&Lt(e.lang)&&this.rtlDiagramOpen&&!this.markdownPreview)||!e||!Lt(e.lang)){this.rtlDiagramEl.classList.remove("hdl-pg-visible"),this.rtlDiagramEl.classList.remove("hdl-pg-expanded"),!this.markdownPreview&&this.editorHostEl&&(this.editorHostEl.style.display=""),this.rtlDiagramStageEl.innerHTML="",this.rtlDiagramExportBtn.disabled=!0;return}this.syncRtlDiagramModeButtons(e.lang),this.syncRtlDiagramExpandedLayout(),this.rtlClkRstCheckbox&&(this.rtlClkRstCheckbox.checked=this.rtlShowClkRstWires),this.rtlLineHopsCheckbox&&(this.rtlLineHopsCheckbox.checked=this.rtlLineHops),(w=this.rtlSymbolStdButtons)==null||w.forEach((p,k)=>{p.classList.toggle("hdl-pg-active",k===this.rtlSymbolStandard)}),this.rtlDiagramEl.classList.add("hdl-pg-visible");const n=++this.rtlDiagramRenderGen,s=this.mountGeneration,r=this.rtlDiagramMode,l=!this.rtlShowClkRstWires,a=this.rtlLineHops,c=this.rtlSymbolStandard,d=()=>!this.isConnected||!this.rtlDiagramOpen||s!==this.mountGeneration||n!==this.rtlDiagramRenderGen,h=this.editor&&!this.isSyncingEditor?this.editor.state.doc.toString():e.content;if(r==="block"){if(!this.rtlDiagramModule){this.rtlDiagramMetaEl.textContent="Loading...",this.rtlDiagramExportBtn.disabled=!0;try{const k=await Mt(()=>import("./rtl-diagram-BJf37Bme.js"),__vite__mapDeps([2,3,1]),import.meta.url);if(d())return;this.rtlDiagramModule=k}catch{if(!this.isConnected||s!==this.mountGeneration)return;this.renderRtlDiagramMessage("Unavailable","Failed to load RTL diagram renderer.");return}}if(d())return;const p=this.rtlDiagramModule.extractRtlDiagram(e.lang,h);if(!p){this.renderRtlDiagramMessage("No entity/module","No VHDL entity or Verilog/SystemVerilog module found to diagram.");return}if(await this.rtlDiagramModule.renderRtlDiagramSvgAsync(p,this.rtlDiagramStageEl,{hideGlobalClkRst:l,lineHops:a}),d())return;this.rtlDiagramMetaEl.textContent=`${p.moduleName} | ${p.ports.length} ports | ${p.blocks.length} blocks`,this.rtlDiagramExportBtn.disabled=!1,requestAnimationFrame(()=>this.fitRtlDiagramView());return}if(!this.logicDiagramModule){this.rtlDiagramMetaEl.textContent="Loading...",this.rtlDiagramExportBtn.disabled=!0;try{const p=await Mt(()=>import("./logic-diagram-DgUG_6y0.js"),__vite__mapDeps([4,3,1]),import.meta.url);if(d())return;this.logicDiagramModule=p}catch{if(!this.isConnected||s!==this.mountGeneration)return;this.renderRtlDiagramMessage("Unavailable","Failed to load logic schematic renderer.");return}}if(d())return;if(r==="logic"){const p=this.logicDiagramModule.extractAstLogicNetlist(e.lang,h);if(!p){this.renderRtlDiagramMessage("No entity/module","No VHDL entity or Verilog/SystemVerilog module found to lower into logic elements.");return}const{stats:k}=await this.logicDiagramModule.renderYosysNetlistSvgAsync(p.netlist,this.rtlDiagramStageEl,{moduleName:p.moduleName,title:`${p.moduleName} (Logic Elements)`,hideGlobalClkRst:l,symbolStandard:c,lineHops:a});if(d())return;this.rtlDiagramMetaEl.textContent=`${k.moduleName} | ${k.portCount} ports | ${k.cellCount} cells`,this.rtlDiagramExportBtn.disabled=!1,requestAnimationFrame(()=>this.fitRtlDiagramView());return}const u=this.getActiveProject();if(!u)return;const g=u.files.filter(p=>p.category==="sources"&&(p.lang==="verilog"||p.lang==="systemverilog"||/\.(v|sv|vh|svh)$/i.test(p.name))).map(p=>({name:p.name,lang:p.lang,content:p.id===e.id?h:p.content}));g.length===0&&g.push({name:e.name,lang:e.lang,content:h});const v=r==="yosys-gates"?"gates":"rtl",m=`${u.id}:${v}:${g.map(p=>`${p.name}:${p.content}`).join("\0")}`,x=this.yosysDiagramCache.get(m);if(x){const{stats:p}=await this.logicDiagramModule.renderYosysNetlistSvgAsync(x.netlist,this.rtlDiagramStageEl,{moduleName:x.moduleName,title:`${x.moduleName} (Yosys ${v==="gates"?"Gates":"RTL"})`,hideGlobalClkRst:l,symbolStandard:c,lineHops:a});if(d())return;this.rtlDiagramMetaEl.textContent=`${p.moduleName} | ${p.portCount} ports | ${p.cellCount} cells`,this.rtlDiagramExportBtn.disabled=!1,requestAnimationFrame(()=>this.fitRtlDiagramView());return}this.renderRtlDiagramMessage("Synthesizing...",`Running YoWASP Yosys (${v==="gates"?"gate-level":"RTL cells"})...`);const S=await this.logicDiagramModule.runYosysNetlistJson(e.lang,g,v);if(d())return;if(!S.ok||!S.netlist||!S.moduleName){this.renderRtlDiagramMessage("Synth error",S.error||"Yosys synthesis failed to produce a schematic netlist.");return}if(this.yosysDiagramCache.size>12){const p=this.yosysDiagramCache.keys().next().value;p!==void 0&&this.yosysDiagramCache.delete(p)}this.yosysDiagramCache.set(m,{netlist:S.netlist,moduleName:S.moduleName,cellCount:S.cellCount??0});const{stats:b}=await this.logicDiagramModule.renderYosysNetlistSvgAsync(S.netlist,this.rtlDiagramStageEl,{moduleName:S.moduleName,title:`${S.moduleName} (Yosys ${v==="gates"?"Gates":"RTL"})`,hideGlobalClkRst:l,symbolStandard:c,lineHops:a});d()||(this.rtlDiagramMetaEl.textContent=`${b.moduleName} | ${b.portCount} ports | ${b.cellCount} cells`,this.rtlDiagramExportBtn.disabled=!1,requestAnimationFrame(()=>this.fitRtlDiagramView()))}handleExportRtlDiagramSvg(){var l,a,c;const e=(l=this.rtlDiagramStageEl)==null?void 0:l.querySelector("svg.hdl-pg-rtl-svg");if(!e)return;const n=e.classList.contains("hdl-pg-logic-svg")?(a=this.logicDiagramModule)==null?void 0:a.serializeLogicSvg(e):(c=this.rtlDiagramModule)==null?void 0:c.serializeRtlDiagramSvg(e);if(!n)return;const s=this.getActiveFile(),r=((s==null?void 0:s.name)??"rtl").replace(/\.[^.]+$/,"")||"rtl";Mt(async()=>{const{downloadTextFile:d}=await import("./waveform-export-D9H4j97y.js");return{downloadTextFile:d}},[],import.meta.url).then(({downloadTextFile:d})=>{d(`${r}-diagram.svg`,n,"image/svg+xml;charset=utf-8")})}toggleMarkdownPreview(e){const t=this.getActiveFile();!t||t.lang!=="markdown"?this.markdownPreview=!1:this.markdownPreview=e!==void 0?e:!this.markdownPreview,this.markdownPreview&&t?(this.saveCurrentEditorToActiveFile(),gi(this.mdPreviewEl,t.content),this.editorHostEl.style.display="none",this.mdPreviewEl.classList.add("hdl-pg-visible")):(this.editorHostEl.style.display="",this.mdPreviewEl.classList.remove("hdl-pg-visible")),this.updateEditorHeader()}updateEditorHeader(){const e=this.getActiveProject(),t=this.getActiveFile(),n=!!(e!=null&&e.dirty);if(this.saveBtn.disabled=!e,this.saveBtn.classList.toggle("hdl-pg-dirty",n),this.saveBtn.textContent=n?"Save *":"Save",!t){this.editorFilePathEl.textContent="No file selected",this.mdPreviewToggleBtn.style.display="none",this.wdPreviewToggleBtn.style.display="none",this.rtlDiagramToggleBtn.style.display="none",this.indentBadgeEl.textContent="",this.refreshWaveDromPreview(),this.refreshRtlDiagramPreview();return}const s=this.isFileUnsaved(t)?" *":"";this.editorFilePathEl.textContent=`${t.category}/${t.name}${s}`,this.indentBadgeEl.textContent=Yt(this.currentIndent),t.lang==="markdown"?(this.mdPreviewToggleBtn.style.display="",this.mdPreviewToggleBtn.textContent=this.markdownPreview?"Edit":"Preview",this.mdPreviewToggleBtn.classList.toggle("hdl-pg-active",this.markdownPreview)):this.mdPreviewToggleBtn.style.display="none",this.isWaveJsonFile(t)?(this.wdPreviewToggleBtn.style.display="",this.wdPreviewToggleBtn.textContent=this.wavePreviewOpen?"Hide Preview":"Live Preview",this.wdPreviewToggleBtn.classList.toggle("hdl-pg-active",this.wavePreviewOpen)):this.wdPreviewToggleBtn.style.display="none",Lt(t.lang)?(this.rtlDiagramToggleBtn.style.display="",this.rtlDiagramToggleBtn.textContent=this.rtlDiagramOpen?"Hide Diagram":"Diagram",this.rtlDiagramToggleBtn.classList.toggle("hdl-pg-active",this.rtlDiagramOpen)):this.rtlDiagramToggleBtn.style.display="none",this.refreshWaveDromPreview(),this.refreshRtlDiagramPreview()}renderProjectTabs(){this.projTabsEl.innerHTML="";for(const n of this.projects){const s=document.createElement("div");s.className=n.id===this.activeProjectId?"hdl-pg-projtab hdl-pg-active":"hdl-pg-projtab",s.addEventListener("click",()=>this.switchProject(n.id));const r=document.createElement("span");if(r.textContent=n.name,s.appendChild(r),n.dirty){const a=document.createElement("span");a.className="hdl-pg-projtab-dirty",a.textContent="*",a.title="Unsaved edits",s.appendChild(a)}const l=document.createElement("button");l.type="button",l.className="hdl-pg-projtab-close",l.textContent="x",l.title=`Close ${n.name}`,l.addEventListener("click",a=>{a.stopPropagation(),this.closeProject(n.id)}),s.appendChild(l),this.projTabsEl.appendChild(s)}const e=this.projTabsEl.querySelector(".hdl-pg-projtab.hdl-pg-active");e==null||e.scrollIntoView({block:"nearest",inline:"nearest"});const t=this.projects.length>0&&this.getActiveProject()!==null;this.workspaceEl.style.display=t?"":"none",this.emptyStateEl.classList.toggle("hdl-pg-visible",!t)}switchProject(e){if(e===this.activeProjectId)return;this.saveCurrentEditorToActiveFile(),this.syncActiveRuntimeState(),this.newFileCategory=null,this.markdownPreview=!1,this.activeProjectId=e,this.persistWorkspaceToStorage(),this.renderProjectTabs(),this.renderSidebar(),this.syncToolbarState();const t=this.getActiveFile();this.loadFileIntoEditor(t,!1),this.restoreProjectRuntimeState(e)}closeProject(e){const t=this.projects.findIndex(l=>l.id===e);if(t===-1)return;const n=this.projects[t];if(!window.confirm(`Close project "${n.name}"? Any unsaved project files will be lost.`))return;e===this.activeProjectId&&this.saveCurrentEditorToActiveFile(),this.projects.splice(t,1),this.runtimeStates.delete(e),this.editorViewStates.deleteProject(e),this.dirtyStructureProjects.delete(e);const r=`${e}:`;for(const l of this.yosysDiagramCache.keys())l.startsWith(r)&&this.yosysDiagramCache.delete(l);if(this.projects.length===0){this.activeProjectId=null,this.newFileCategory=null,this.markdownPreview=!1,this.consoleLines=[],this.diagnostics=[],this.setViewerData(Tt),this.persistWorkspaceToStorage(),this.renderConsole(),this.renderDiagnosticsPanel(),this.renderProjectTabs(),this.renderSidebar(),this.syncToolbarState(),this.loadFileIntoEditor(null);return}if(e===this.activeProjectId){const l=this.projects[Math.min(t,this.projects.length-1)];this.activeProjectId=l.id,this.newFileCategory=null,this.markdownPreview=!1,this.persistWorkspaceToStorage(),this.renderProjectTabs(),this.renderSidebar(),this.syncToolbarState(),this.loadFileIntoEditor(this.getActiveFile(),!1),this.restoreProjectRuntimeState(l.id);return}this.persistWorkspaceToStorage(),this.renderProjectTabs(),this.renderSidebar(),this.syncToolbarState()}toggleNewProjectBar(e){const t=this.newProjectOpen;this.newProjectOpen=e!==void 0?e:!this.newProjectOpen,this.newProjBarEl.classList.toggle("hdl-pg-open",this.newProjectOpen),this.newProjectOpen&&(t||(this.newProjNameInput.value=""),this.newProjNameInput.focus())}confirmNewProject(){const e=this.newProjNameInput.value.trim()||"untitled_project",t=this.deduplicateProjectName(e),n=this.newProjLangSelect.value||"vhdl",s=ls(t,n);this.saveCurrentEditorToActiveFile(),this.syncActiveRuntimeState();const r=this.projects.length===0;this.projects.push(s),this.activeProjectId=s.id,this.newFileCategory=null,this.markdownPreview=!1,this.toggleNewProjectBar(!1),this.persistWorkspaceToStorage(),this.renderProjectTabs(),this.renderSidebar(),this.syncToolbarState(),this.loadFileIntoEditor(this.getActiveFile(),!1),this.restoreProjectRuntimeState(s.id),r&&requestAnimationFrame(()=>{var l,a;(l=this.editor)==null||l.requestMeasure(),(a=this.getActiveViewer())==null||a.redraw()}),this.debugLog(`Created new project "${s.name}" (${n})`)}openExampleProject(e){const t=this.projects.find(l=>l.templateId===e&&!l.dirty);if(t){this.toggleNewProjectBar(!1),this.switchProject(t.id),this.debugLog(`Focused existing clean example "${t.name}" (${e})`);return}const n=Xe(e);if(!n)return;this.saveCurrentEditorToActiveFile(),this.syncActiveRuntimeState();const s=n.create();s.name=this.deduplicateProjectName(s.name);const r=this.projects.length===0;this.projects.push(s),this.activeProjectId=s.id,this.newFileCategory=null,this.markdownPreview=!1,this.toggleNewProjectBar(!1),this.persistWorkspaceToStorage(),this.renderProjectTabs(),this.renderSidebar(),this.syncToolbarState(),this.loadFileIntoEditor(this.getActiveFile(),!1),this.restoreProjectRuntimeState(s.id),r&&requestAnimationFrame(()=>{var l,a;(l=this.editor)==null||l.requestMeasure(),(a=this.getActiveViewer())==null||a.redraw()}),this.debugLog(`Loaded example project "${s.name}" (template=${e})`)}syncToolbarLayoutForSidebar(){var e;(e=this.toolbarEl)==null||e.classList.toggle("hdl-pg-sidebar-collapsed",!this.sidebarOpen),this.sidebarOpen?this.tbSidebarEl.append(this.filesToggleBtn):this.tbEditorLeftEl.prepend(this.filesToggleBtn)}toggleSidebar(){this.sidebarOpen=!this.sidebarOpen,this.workspaceEl.classList.toggle("hdl-pg-sidebar-collapsed",!this.sidebarOpen),this.filesToggleBtn.classList.toggle("hdl-pg-active",this.sidebarOpen),this.syncToolbarLayoutForSidebar(),requestAnimationFrame(()=>{var e;return(e=this.getActiveViewer())==null?void 0:e.redraw()})}renderSidebar(){this.sidebarEl.innerHTML="",this.testsPanelBodyEl=null,this.testsCountEl=null;const e=this.getActiveProject();if(!e)return;const t=document.createElement("div");t.className="hdl-pg-sidebar-files",t.append(this.buildFileSection(e,"sources","SOURCES"),this.buildFileSection(e,"tests","TESTS"),this.buildFileSection(e,"docs","DOCS"));const n=document.createElement("div");n.className="hdl-pg-sidebar-tests";const s=document.createElement("div");s.className="hdl-pg-tests-hdr";const r=document.createElement("span");r.className="hdl-pg-section-title",r.textContent="AVAILABLE TESTS";const l=document.createElement("div");l.className="hdl-pg-test-group-actions";const a=document.createElement("span");a.className="hdl-pg-test-count",a.textContent="0",this.testsCountEl=a;const c=document.createElement("button");c.type="button",c.className="hdl-pg-mini-btn hdl-pg-test-group-run",c.textContent="Run All",c.title="Run all discovered tests in this project",c.addEventListener("click",()=>this.runAllProjectTests()),l.append(a,c),s.append(r,l);const d=document.createElement("div");d.className="hdl-pg-tests-body",this.testsPanelBodyEl=d,n.append(s,d),this.sidebarEl.append(t,n),this.renderTestsList(e)}renderTestsList(e){if(!this.testsPanelBodyEl||!this.testsCountEl)return;const t=this.getOrCreateRuntimeState(e.id),n=this.getActiveTestKey(e,t),s=Ot(e),r=s.reduce((l,a)=>l+a.tests.length,0);if(this.testsCountEl.textContent=String(r),this.testsPanelBodyEl.innerHTML="",s.length===0){const l=document.createElement("div");l.className="hdl-pg-file-empty",l.textContent="No tests detected in tests/",this.testsPanelBodyEl.appendChild(l),this.renderProbesPanel();return}for(const l of s){const a=document.createElement("div");a.className="hdl-pg-test-group",a.dataset.simulator=l.simulator;const c=this.collapsedTestGroups.has(l.simulator),d=()=>{this.collapsedTestGroups.has(l.simulator)?this.collapsedTestGroups.delete(l.simulator):this.collapsedTestGroups.add(l.simulator),this.renderTestsList(e)},h=document.createElement("div");h.className="hdl-pg-test-group-hdr",h.setAttribute("role","button"),h.tabIndex=0,h.setAttribute("aria-expanded",c?"false":"true"),h.addEventListener("click",d),h.addEventListener("keydown",p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),d())});const u=document.createElement("span");u.className="hdl-pg-test-group-left";const g=document.createElement("span");g.className="hdl-pg-test-chevron",g.textContent=c?">":"v";const v=document.createElement("span");v.className="hdl-pg-test-group-label",v.textContent=l.label,u.append(g,v);const m=document.createElement("div");m.className="hdl-pg-test-group-actions";let x=0,S=0;for(const p of l.tests){const k=t.testResults.get(p.id);(k==null?void 0:k.status)==="pass"?x+=1:(k==null?void 0:k.status)==="fail"&&(S+=1)}const b=document.createElement("span");S>0?(b.className="hdl-pg-test-count hdl-pg-count-fail",b.textContent=`${x}/${l.tests.length} FAIL`):x===l.tests.length&&l.tests.length>0?(b.className="hdl-pg-test-count hdl-pg-count-pass",b.textContent=`${x}/${l.tests.length} PASS`):x>0?(b.className="hdl-pg-test-count hdl-pg-count-pass",b.textContent=`${x}/${l.tests.length}`):(b.className="hdl-pg-test-count",b.textContent=String(l.tests.length));const w=document.createElement("button");if(w.type="button",w.className="hdl-pg-mini-btn hdl-pg-test-group-run",w.textContent="Run",w.title=`Run all ${l.tests.length} test(s) in ${l.label}`,w.addEventListener("click",p=>{p.stopPropagation(),this.runTestGroup(l)}),m.append(b,w),h.append(u,m),a.appendChild(h),!c){const p=document.createElement("ul");p.className="hdl-pg-test-list";for(const k of l.tests){const E=document.createElement("li"),y=k.id===n,C=t.testResults.get(k.id),R=C?C.status:"idle";E.className=y?"hdl-pg-test-item hdl-pg-selected":"hdl-pg-test-item",E.dataset.testId=k.id,E.dataset.status=R,E.title=C?`${k.filePath}:${k.line} - ${R.toUpperCase()} (${C.assertionsPassed}/${C.assertionsPassed+C.assertionsFailed} checks, ${C.durationMs.toFixed(1)} ms)`:`${k.filePath}:${k.line}`,E.addEventListener("click",()=>this.selectAndOpenTest(k));const Y=document.createElement("span");Y.className=`hdl-pg-status-pill hdl-pg-status-${R}`,Y.textContent=R==="pass"?"PASS":R==="fail"?"FAIL":"--";const G=document.createElement("span");G.className="hdl-pg-test-name",G.textContent=k.name;const I=document.createElement("button");I.type="button",I.className="hdl-pg-mini-btn hdl-pg-test-run",I.textContent="Run",I.title=`Run ${k.name}`,I.addEventListener("click",T=>{T.stopPropagation(),this.runDiscoveredTest(l.label,k)}),E.append(Y,G,I),p.appendChild(E)}a.appendChild(p)}this.testsPanelBodyEl.appendChild(a)}this.renderProbesPanel(),this.renderTestOutputPanel()}selectAndOpenTest(e){const t=this.getActiveProject();if(!t)return;const n=this.getOrCreateRuntimeState(t.id),s=n.selectedTestId!==e.id;n.selectedTestId=e.id;const r=n.testVcds.get(e.id);if(r&&(n.fullVcd=r.fullVcd,n.vcdText=r.vcdText),this.editor){e.fileId!==t.activeFileId&&t.files.some(d=>d.id===e.fileId)&&this.selectFile(e.fileId);const l=this.editor.state.doc,a=Math.min(Math.max(1,e.line),l.lines),c=l.line(a);this.editorScrollRestoreSeq+=1,this.editor.dispatch({selection:{anchor:c.from},scrollIntoView:!0}),this.editor.focus(),this.setMobilePane("editor")}this.renderTestsList(t),(s||r)&&this.syncWaveformToSelectedTest(t,n)}async executeTests(e,t,n,s){if(t.length===0)return;this.saveCurrentEditorToActiveFile();const r=this.mountGeneration,{runSingleTest:l}=await Mt(async()=>{const{runSingleTest:E}=await import("./test-runner-C5uC5CjW.js");return{runSingleTest:E}},__vite__mapDeps([5,1]),import.meta.url);if(!this.isConnected||r!==this.mountGeneration)return;this.setMobilePane("output");const a=this.getOrCreateRuntimeState(e.id);this.captureActiveViewerStates(a);const c=a.classicView,d=a.surferView;let h=[],u=[];try{u=this.lintProjectFiles(e,void 0,!1);const E=new Set(e.files.filter(y=>y.category==="sources").map(y=>y.id));h=u.filter(y=>y.fileId!==void 0&&E.has(y.fileId))}catch{h=[],u=[]}a.portDirs=void 0;const g=h.filter(E=>E.severity==="error"),v=h.filter(E=>E.severity==="warning"),m=[n];for(const E of v){const y=E.file?`${E.file}:${E.line}:${E.col}`:`L${E.line}:${E.col}`;m.push(`[WARN] ${y} [${E.code}] ${E.message}`)}let x=0,S=0;for(const E of t){const y=l(e,E,g);if(a.testResults.set(E.id,y),y.status==="pass"?x+=1:S+=1,m.push(...y.output),y.vcd)try{const C=this.bridge.parseVcd(y.vcd);a.testVcds.set(E.id,{fullVcd:C,vcdText:y.vcd})}catch{}}s&&m.push(`[TEST] ${s}: ${x}/${t.length} completed (${x} passed, ${S} failed).`);const b=this.getActiveTestKey(e,a),w=a.testVcds.get(b);if(g.length>0)a.fullVcd=null,a.vcd=null,a.vcdText="",this.setViewerData(Tt,!1);else if(w){a.fullVcd=w.fullVcd,a.vcdText=w.vcdText;const E=this.buildProbedVcd(e,a,w.fullVcd);a.vcd=E,this.setViewerData(E,!1),E.signals.length>0&&(c&&this.classicViewer&&this.classicViewer.restoreViewState(c),d&&this.surferViewer&&this.surferViewer.restoreViewState(d))}this.diagnostics=u;const p=500,k=[...this.consoleLines,...m];if(this.consoleLines=k.length>p?k.slice(k.length-p):k,a.consoleLines=[...this.consoleLines],a.diagnostics=[...this.diagnostics],a.activeTab=this.activeTab,a.hasSimulated=!0,a.vcd&&a.vcd.signals.length>0&&this.captureActiveViewerStates(a),this.renderTestsList(e),this.renderProbesPanel(),this.renderTestOutputPanel(),this.renderConsole(),this.renderDiagnosticsPanel(),this.editor)try{Ut(this.editor)}catch{}}runDiscoveredTest(e,t){const n=this.getActiveProject();if(!n)return;const s=this.getOrCreateRuntimeState(n.id);s.selectedTestId=t.id,this.executeTests(n,[t],`[TEST] Running ${e} :: ${t.name} (${t.filePath}:${t.line})`)}runTestGroup(e){const t=this.getActiveProject();if(!t||e.tests.length===0)return;const n=this.getOrCreateRuntimeState(t.id);e.tests.some(l=>l.id===n.selectedTestId)||(n.selectedTestId=e.tests[0].id);const r=e.tests.map(l=>l.name).join(", ");this.executeTests(t,e.tests,`[TEST] Running group ${e.label} (${e.tests.length} test(s)): ${r}`,`Group ${e.label}`)}runAllProjectTests(){const e=this.getActiveProject();if(!e)return;const t=Ot(e),n=t.flatMap(s=>s.tests);n.length!==0&&this.executeTests(e,n,`[TEST] Running all ${n.length} test(s) across ${t.length} simulator group(s)...`,"All tests")}renderTestOutputPanel(){var w;const e=(w=this.tabButtons)==null?void 0:w.get("tests"),t=this.getActiveProject();if(!this.testOutputEl)return;if(!t){e&&(e.textContent="Tests",e.classList.remove("hdl-pg-tab-pass","hdl-pg-tab-fail")),this.testOutputEl.innerHTML="";return}const n=this.getOrCreateRuntimeState(t.id),r=Ot(t).flatMap(p=>p.tests.map(k=>({test:k,groupLabel:p.label}))),l=this.getActiveTestKey(t,n);let a=0,c=0,d=0;for(const{test:p}of r){const k=n.testResults.get(p.id);k?k.status==="pass"?a+=1:c+=1:d+=1}e&&(e.classList.remove("hdl-pg-tab-pass","hdl-pg-tab-fail"),c>0?(e.textContent=`Tests (${c} FAIL)`,e.classList.add("hdl-pg-tab-fail")):a>0?(e.textContent=`Tests (${a}/${r.length} PASS)`,e.classList.add("hdl-pg-tab-pass")):e.textContent="Tests"),this.testOutputEl.innerHTML="";const h=document.createElement("div");h.className="hdl-pg-tests-out-hdr";const u=document.createElement("div");u.className="hdl-pg-tests-out-summary";const g=document.createElement("span");g.className=a>0?"hdl-pg-status-pill hdl-pg-status-pass":"hdl-pg-status-pill hdl-pg-status-idle",g.textContent=`PASS: ${a}`;const v=document.createElement("span");v.className=c>0?"hdl-pg-status-pill hdl-pg-status-fail":"hdl-pg-status-pill hdl-pg-status-idle",v.textContent=`FAIL: ${c}`;const m=document.createElement("span");m.textContent=`Pending: ${d}`,u.append(g,v,m);const x=document.createElement("button");if(x.type="button",x.className="hdl-pg-mini-btn",x.textContent="Run All Tests",x.disabled=r.length===0,x.addEventListener("click",()=>this.runAllProjectTests()),h.append(u,x),this.testOutputEl.appendChild(h),r.length===0){const p=document.createElement("div");p.className="hdl-pg-diag-empty",p.textContent="No tests discovered in tests/.",this.testOutputEl.appendChild(p),this.syncOutputContextualButtonStates();return}const S=this.testFilter==="fail"?r.filter(({test:p})=>{var k;return((k=n.testResults.get(p.id))==null?void 0:k.status)==="fail"}):r;if(S.length===0){const p=document.createElement("div");p.className="hdl-pg-diag-empty",p.textContent="0 failing tests.",this.testOutputEl.appendChild(p),this.syncOutputContextualButtonStates();return}const b=document.createElement("div");b.className="hdl-pg-tests-out-list";for(const{test:p,groupLabel:k}of S){const E=n.testResults.get(p.id),y=E?E.status:"idle",C=document.createElement("div");C.className=p.id===l?"hdl-pg-test-card hdl-pg-selected":"hdl-pg-test-card",C.dataset.testId=p.id,C.dataset.status=y;const R=document.createElement("div");R.className="hdl-pg-test-card-hdr",R.addEventListener("click",()=>this.selectAndOpenTest(p));const Y=document.createElement("div");Y.className="hdl-pg-test-card-left";const G=document.createElement("span");G.className=`hdl-pg-status-pill hdl-pg-status-${y}`,G.textContent=y==="pass"?"PASS":y==="fail"?"FAIL":"PENDING";const I=document.createElement("span");I.className="hdl-pg-test-card-title",I.textContent=p.name;const T=document.createElement("span");T.className="hdl-pg-test-card-sim",T.textContent=`[${k}]`,Y.append(G,I,T);const L=document.createElement("div");if(L.className="hdl-pg-test-card-right",E){const X=document.createElement("span");X.textContent=`${E.assertionsPassed}/${E.assertionsPassed+E.assertionsFailed} checks`;const J=document.createElement("span");J.textContent=`${E.durationMs.toFixed(1)} ms`,L.append(X,J)}const $=document.createElement("button");$.type="button",$.className="hdl-pg-mini-btn",$.textContent="Run",$.addEventListener("click",X=>{X.stopPropagation(),this.runDiscoveredTest(k,p)}),L.appendChild($),R.append(Y,L);const q=document.createElement("pre");q.className=y==="fail"?"hdl-pg-test-card-pre hdl-pg-test-pre-fail":y==="idle"?"hdl-pg-test-card-pre hdl-pg-test-pre-idle":"hdl-pg-test-card-pre",q.textContent=E?E.output.join(`
`):"Not run yet. Click Run to execute this test.",C.append(R,q),b.appendChild(C)}this.testOutputEl.appendChild(b),this.syncOutputContextualButtonStates()}toggleProbesPanel(e){this.probesOpen=e!==void 0?e:!this.probesOpen,this.probesToggleBtn.classList.toggle("hdl-pg-active",this.probesOpen),this.probesPaneEl.classList.toggle("hdl-pg-open",this.probesOpen),this.probesOpen&&this.activeTab!=="waveforms"&&this.setActiveTab("waveforms"),this.renderProbesPanel(),requestAnimationFrame(()=>{var t;return(t=this.getActiveViewer())==null?void 0:t.redraw()})}applyProbePreset(e){const t=this.getActiveProject();if(!t)return;const n=this.getOrCreateRuntimeState(t.id);if(!n.fullVcd)return;const s=this.getActiveTestKey(t,n),r=new Set;if(e==="all")for(const l of n.fullVcd.signals)r.add(l.name);else if(e==="ports")for(const l of n.fullVcd.signals)l.name.includes(".internal.")||r.add(l.name);n.testProbes.set(s,r),this.syncWaveformToSelectedTest(t,n)}renderProbesPanel(){if(!this.probesBodyEl||!this.probesTestLabelEl||!this.probesCountEl)return;const e=this.getActiveProject();if(!e){this.probesTestLabelEl.textContent="No project",this.probesCountEl.textContent="0/0",this.probesBodyEl.innerHTML="";return}const t=this.getOrCreateRuntimeState(e.id),n=this.getActiveTestMeta(e,t);this.probesTestLabelEl.textContent=n?n.name:e.name,this.probesTestLabelEl.title=n?`${n.filePath}:${n.line}`:e.name;const s=t.fullVcd;if(this.probesBodyEl.innerHTML="",!s||s.signals.length===0){this.probesCountEl.textContent="0/0";const g=document.createElement("div");g.className="hdl-pg-file-empty",g.textContent="Run simulation to list signals.",this.probesBodyEl.appendChild(g);return}const r=this.getActiveTestKey(e,t),l=this.getOrInitProbesForTest(t,r,s);this.probesCountEl.textContent=`${l.size}/${s.signals.length}`;const a=this.probeFilterText,c=s.signals.filter(g=>!g.name.includes(".internal.")&&(!a||g.name.toLowerCase().includes(a))),d=s.signals.filter(g=>g.name.includes(".internal.")&&(!a||g.name.toLowerCase().includes(a)));let h=t.portDirs;if(!h){h=new Map;try{const g=Ke(e);if(g.ok&&g.dut)for(const v of g.dut.ports)h.set(v.name.toLowerCase(),v.dir)}catch{}t.portDirs=h}const u=(g,v,m)=>{if(v.length===0)return;const x=document.createElement("div");x.className="hdl-pg-probe-group-hdr",x.textContent=g,this.probesBodyEl.appendChild(x);for(const S of v){const b=S.name.includes(".")?S.name.slice(S.name.lastIndexOf(".")+1):S.name,w=m?h.get(b.toLowerCase()):void 0,p=document.createElement("label");p.className="hdl-pg-probe-item",p.dataset.signalName=S.name,w?(p.dataset.portDir=w,p.title=`${S.name} (${w})`):p.title=S.name;const k=document.createElement("input");if(k.type="checkbox",k.checked=l.has(S.name),k.addEventListener("change",()=>{k.checked?l.add(S.name):l.delete(S.name),this.syncWaveformToSelectedTest(e,t)}),p.append(k),w){const y=document.createElement("span");y.className=`hdl-pg-probe-dir hdl-pg-dir-${w}`,y.textContent=w==="inout"?"IO":w.toUpperCase(),p.append(y)}const E=document.createElement("span");if(E.className="hdl-pg-probe-name",E.textContent=b,p.append(E),S.width>1){const y=document.createElement("span");y.className="hdl-pg-probe-width",y.textContent=`[${S.width-1}:0]`,p.appendChild(y)}this.probesBodyEl.appendChild(p)}};if(u("PORTS",c,!0),u("INTERNAL",d,!1),c.length===0&&d.length===0){const g=document.createElement("div");g.className="hdl-pg-file-empty",g.textContent="No matching signals.",this.probesBodyEl.appendChild(g)}}buildFileSection(e,t,n){const s=document.createElement("div");s.className="hdl-pg-section";const r=document.createElement("div");r.className="hdl-pg-section-hdr";const l=document.createElement("span");l.className="hdl-pg-section-title",l.textContent=n;const a=document.createElement("div");a.className="hdl-pg-section-btns";const c=document.createElement("button");c.type="button",c.className="hdl-pg-mini-btn",c.textContent="+",c.title=`New file in ${t}/`,c.addEventListener("click",g=>{g.stopPropagation();const v=this.newFileCategory!==t;this.newFileCategory=v?t:null,this.focusNewFileInput=v,this.renderSidebar()});const d=document.createElement("button");if(d.type="button",d.className="hdl-pg-mini-btn",d.textContent="Import",d.title=`Import local files into ${t}/`,d.addEventListener("click",g=>{g.stopPropagation(),this.importTargetCategory=t,this.fileInputEl.value="",this.fileInputEl.click()}),a.append(c,d),r.append(l,a),s.appendChild(r),this.newFileCategory===t){const g=document.createElement("div");g.className="hdl-pg-newfile-row";const v=document.createElement("input");v.type="text",v.className="hdl-pg-input",v.placeholder=t==="sources"?`module.${cn(e.defaultLang)}`:t==="docs"?"notes.md":"test_top.py";let m=!1;const x=()=>{if(m)return;m=!0;const p=v.value.trim();if(!p){this.newFileCategory=null,this.renderSidebar();return}this.createNewFile(e,t,p)},S=()=>{m||(m=!0,this.newFileCategory=null,this.renderSidebar())};v.addEventListener("keydown",p=>{p.key==="Enter"?(p.preventDefault(),p.stopPropagation(),x()):p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),S())});const b=document.createElement("button");b.type="button",b.className="hdl-pg-mini-btn",b.textContent="Add",b.addEventListener("mousedown",p=>p.preventDefault()),b.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation(),x()});const w=document.createElement("button");w.type="button",w.className="hdl-pg-mini-btn",w.textContent="x",w.title="Cancel",w.addEventListener("mousedown",p=>p.preventDefault()),w.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation(),S()}),g.append(v,b,w),s.appendChild(g),this.focusNewFileInput&&(this.focusNewFileInput=!1,requestAnimationFrame(()=>v.focus()))}const h=e.files.filter(g=>g.category===t);if(h.length===0){const g=document.createElement("div");return g.className="hdl-pg-file-empty",g.textContent="No files",s.appendChild(g),s}const u=document.createElement("ul");u.className="hdl-pg-filelist";for(const g of h){const v=document.createElement("li"),m=g.id===e.activeFileId;v.className=m?"hdl-pg-fileitem hdl-pg-active":"hdl-pg-fileitem",v.dataset.fileId=g.id,v.addEventListener("click",()=>this.selectFile(g.id));const x=document.createElement("span");if(x.className="hdl-pg-filename",x.textContent=g.name,x.title=`${t}/${g.name}`,v.appendChild(x),this.isFileUnsaved(g)){const b=document.createElement("span");b.className="hdl-pg-file-dirty",b.textContent="*",b.title="Unsaved changes",v.appendChild(b)}const S=document.createElement("button");S.type="button",S.className="hdl-pg-file-del",S.textContent="x",S.title=`Delete ${g.name}`,S.addEventListener("click",b=>{b.stopPropagation(),this.deleteFile(e,g.id)}),v.appendChild(S),u.appendChild(v)}return s.appendChild(u),s}createNewFile(e,t,n){this.saveCurrentEditorToActiveFile();const s=this.deduplicateFileName(e,t,n);if(!s){this.newFileCategory=null,this.renderSidebar();return}const r=t==="docs"&&!s.includes(".")?"markdown":fe(s,e.defaultLang),l=`file_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,a={id:l,name:s,category:t,lang:r,content:"",savedContent:""};e.files.push(a),e.activeFileId=l,this.dirtyStructureProjects.add(e.id),this.recomputeProjectDirty(e),this.newFileCategory=null,this.markdownPreview=!1,this.renderProjectTabs(),this.renderSidebar(),this.persistWorkspaceToStorage();const c=this.sidebarEl.querySelector(`[data-file-id="${l}"]`);c==null||c.scrollIntoView({block:"nearest"}),this.loadFileIntoEditor(a),this.setMobilePane("editor")}deleteFile(e,t){const n=e.files.findIndex(c=>c.id===t);if(n===-1)return;const s=e.files[n];if(!window.confirm(`Delete "${s.category}/${s.name}" from ${e.name}?`))return;const l=e.activeFileId===t;l&&this.saveCurrentEditorToActiveFile(),e.files.splice(n,1),this.editorViewStates.deleteFile(e.id,t),this.dirtyStructureProjects.add(e.id),this.recomputeProjectDirty(e),this.newFileCategory=null;let a=null;l&&(a=e.files[Math.min(n,e.files.length-1)]??null,e.activeFileId=a?a.id:"",this.markdownPreview=!1),this.renderProjectTabs(),this.renderSidebar(),this.persistWorkspaceToStorage(),l?this.loadFileIntoEditor(a):this.updateEditorHeader()}selectFile(e){const t=this.getActiveProject();if(!t||t.activeFileId===e)return;this.saveCurrentEditorToActiveFile(),t.activeFileId=e,this.newFileCategory=null,this.markdownPreview=!1,this.renderSidebar();const n=this.getActiveFile();this.loadFileIntoEditor(n),this.setMobilePane("editor"),n&&this.debugLog(`Switched file to ${n.category}/${n.name} (lang=${n.lang}, indent=${Yt(this.currentIndent)})`)}loadFileIntoEditor(e,t=!0){if(!this.editor)return;const n=this.getActiveProject(),s=(e==null?void 0:e.content)??"",r=(e==null?void 0:e.lang)??"text",l=n&&e?this.editorViewStates.get(n.id,e.id,s.length):null;this.currentIndent=Le(s,r),this.markdownPreview=!1,this.editorHostEl.style.display="",this.mdPreviewEl.classList.remove("hdl-pg-visible");const a=++this.editorScrollRestoreSeq;this.isSyncingEditor=!0;try{this.editor.dispatch({changes:{from:0,to:this.editor.state.doc.length,insert:s},selection:l?{anchor:l.anchor,head:l.head}:{anchor:0},scrollIntoView:!l,effects:[this.langCompartment.reconfigure(De(r)),this.indentCompartment.reconfigure(this.createIndentExtensions(this.currentIndent)),this.readOnlyCompartment.reconfigure([Zt.readOnly.of(!e),Xt.editable.of(!!e)])]})}finally{this.isSyncingEditor=!1}const c=this.editor.scrollDOM,d=l?l.scrollTop:0,h=l?l.scrollLeft:0;c.scrollTop=d,c.scrollLeft=h;const u=(n==null?void 0:n.id)??null,g=(e==null?void 0:e.id)??null;if(requestAnimationFrame(()=>{var v;!this.editor||this.editorScrollRestoreSeq!==a||this.activeProjectId!==u||((v=this.getActiveFile())==null?void 0:v.id)!==g||(this.editor.scrollDOM.scrollTop=d,this.editor.scrollDOM.scrollLeft=h)}),this.updateEditorHeader(),t){try{Ut(this.editor)}catch{}this.runDiagnosticsNow()}}async handleFileImport(){const e=this.getActiveProject(),t=this.fileInputEl.files;if(!e||!t||t.length===0)return;this.saveCurrentEditorToActiveFile();const n=e.id,s=this.importTargetCategory,r=Array.from(t);this.fileInputEl.value="";let l=null;for(let a=0;a<r.length;a++){const c=r[a],d=await c.text();if(!this.isConnected||!this.projects.some(m=>m.id===n))return;const h=this.deduplicateFileName(e,s,c.name);if(!h)continue;const u=fe(h,e.defaultLang),v={id:`imp_${Date.now().toString(36)}_${a}_${Math.random().toString(36).slice(2,5)}`,name:h,category:s,lang:u,content:d,savedContent:d};e.files.push(v),l||(l=v)}l&&this.isConnected&&this.projects.some(a=>a.id===n)&&(this.dirtyStructureProjects.add(e.id),this.recomputeProjectDirty(e),this.renderProjectTabs(),this.activeProjectId===n&&(e.activeFileId=l.id,this.renderSidebar(),this.loadFileIntoEditor(l),this.setMobilePane("editor")),this.persistWorkspaceToStorage())}handleExportZip(){const e=this.getActiveProject();e&&(this.saveCurrentEditorToActiveFile(),Mt(async()=>{const{exportProjectZip:t}=await import("./zip-export-DWUxV1Ow.js");return{exportProjectZip:t}},[],import.meta.url).then(({exportProjectZip:t})=>{t(e)}))}handleExportWaveforms(e){const t=this.getActiveProject();if(!t)return;const n=this.runtimeStates.get(t.id),s=n!=null&&n.vcd&&n.vcd.signals.length>0?n.vcd:n==null?void 0:n.fullVcd;!s||s.signals.length===0||Mt(async()=>{const{exportWaveformsCsvDownload:r,exportWaveformsWaveJsonDownload:l}=await import("./waveform-export-D9H4j97y.js");return{exportWaveformsCsvDownload:r,exportWaveformsWaveJsonDownload:l}},[],import.meta.url).then(({exportWaveformsCsvDownload:r,exportWaveformsWaveJsonDownload:l})=>{e==="csv"?(r(t.name,s,this.currentRadix),this.debugLog(`Exported ${s.signals.length} waveform signals to CSV (radix=${this.currentRadix})`)):(l(t.name,s,this.currentRadix),this.debugLog(`Exported ${s.signals.length} waveform signals to WaveJSON (radix=${this.currentRadix})`))})}async copyTextWithFeedback(e,t,n){if(!(!t||!navigator.clipboard||typeof navigator.clipboard.writeText!="function"))try{await navigator.clipboard.writeText(t),e.textContent="Copied",window.setTimeout(()=>{e.textContent==="Copied"&&(e.textContent=n)},1200)}catch{}}toggleConsoleAutoScroll(){var e;this.consoleAutoScroll=!this.consoleAutoScroll,(e=this.consoleAutoScrollBtn)==null||e.classList.toggle("hdl-pg-active",this.consoleAutoScroll),this.consoleAutoScroll&&this.consolePanel&&(this.consolePanel.scrollTop=this.consolePanel.scrollHeight)}async handleCopyConsole(){const e=this.consoleLines.join(`
`);await this.copyTextWithFeedback(this.consoleCopyBtn,e,"Copy Log")}handleDownloadConsole(){const e=this.getActiveProject();if(!e||this.consoleLines.length===0)return;const t=e.name.trim().toLowerCase().replace(/[^a-z0-9._-]+/g,"-").replace(/^-+|-+$/g,"")||"hdl-project",n=`${this.consoleLines.join(`
`)}
`;Mt(async()=>{const{downloadTextFile:s}=await import("./waveform-export-D9H4j97y.js");return{downloadTextFile:s}},[],import.meta.url).then(({downloadTextFile:s})=>{s(`${t}-console.log`,n,"text/plain;charset=utf-8")})}handleClearConsole(){const e=this.getActiveProject();if(this.consoleLines=[],e){const t=this.getOrCreateRuntimeState(e.id);t.consoleLines=[]}this.renderConsole()}setDiagFilter(e){var t;this.diagFilter=e,(t=this.diagFilterButtons)==null||t.forEach((n,s)=>{n.classList.toggle("hdl-pg-active",s===e)}),this.renderDiagnosticsPanel()}async handleCopyDiagnostics(){const t=(this.diagFilter==="all"?this.diagnostics:this.diagnostics.filter(n=>n.severity===this.diagFilter)).map(n=>{const s=n.file?`${n.file}:${n.line}:${n.col}`:`L${n.line}:${n.col}`;return`${n.severity.toUpperCase()} ${s} [${n.code}] ${n.message}`});await this.copyTextWithFeedback(this.diagCopyBtn,t.join(`
`),"Copy")}setTestFilter(e){var t;this.testFilter=e,(t=this.testFilterButtons)==null||t.forEach((n,s)=>{n.classList.toggle("hdl-pg-active",s===e)}),this.renderTestOutputPanel()}handleResetTestResults(){const e=this.getActiveProject();if(!e)return;const t=this.getOrCreateRuntimeState(e.id);t.testResults.clear(),t.testVcds.clear(),this.renderTestsList(e),this.renderTestOutputPanel(),this.syncOutputContextualButtonStates()}syncOutputContextualButtonStates(){const e=this.getActiveProject(),t=e!==null,n=this.consoleLines.length>0,s=this.diagnostics.length>0,r=e?this.runtimeStates.get(e.id):void 0,l=e?Ot(e).some(c=>c.tests.length>0):!1,a=!!(r&&r.testResults.size>0);this.consoleCopyBtn&&(this.consoleCopyBtn.disabled=!n),this.consoleDownloadBtn&&(this.consoleDownloadBtn.disabled=!t||!n),this.consoleClearBtn&&(this.consoleClearBtn.disabled=!n),this.consoleAutoScrollBtn&&this.consoleAutoScrollBtn.classList.toggle("hdl-pg-active",this.consoleAutoScroll),this.diagCopyBtn&&(this.diagCopyBtn.disabled=!s),this.testsRunAllToolbarBtn&&(this.testsRunAllToolbarBtn.disabled=!l),this.testsResetBtn&&(this.testsResetBtn.disabled=!a)}syncToolbarState(){const e=this.getActiveProject(),t=e!==null;this.saveBtn.disabled=!t,this.runBtn.disabled=!t,this.exportBtn.disabled=!t;const n=e?this.runtimeStates.get(e.id):void 0,s=!!(n!=null&&n.vcd&&n.vcd.signals.length>0);this.exportWaveJsonBtn&&(this.exportWaveJsonBtn.disabled=!t||!s),this.exportWaveCsvBtn&&(this.exportWaveCsvBtn.disabled=!t||!s),this.syncOutputTabControlsVisibility(),this.syncOutputContextualButtonStates();const r=!e||e.defaultLang==="vhdl";this.synthBtn.disabled=!t||r||this.isSynthesizing,this.synthBtn.title=t?r?"Yosys in-browser synthesis is available for Verilog and SystemVerilog.":"Synthesize project with YoWASP Yosys":"Open a project to synthesize"}syncOutputTabControlsVisibility(){this.outputTabControls&&this.outputTabControls.forEach((e,t)=>{e.classList.toggle("hdl-pg-hidden",t!==this.activeTab)})}setRadix(e){var t,n;this.currentRadix=e,this.radixButtons.forEach((s,r)=>{s.classList.toggle("hdl-pg-active",r===e)}),(t=this.classicViewer)==null||t.setRadix(e),(n=this.surferViewer)==null||n.setRadix(e)}setActiveTab(e){if(this.activeTab=e,this.activeProjectId){const t=this.getOrCreateRuntimeState(this.activeProjectId);t.activeTab=e}this.tabButtons.forEach((t,n)=>{t.classList.toggle("hdl-pg-active",n===e)}),this.tabPanels.forEach((t,n)=>{t.classList.toggle("hdl-pg-active",n===e)}),this.syncOutputTabControlsVisibility(),this.syncOutputContextualButtonStates(),e==="waveforms"?requestAnimationFrame(()=>{var t;return(t=this.getActiveViewer())==null?void 0:t.redraw()}):e==="console"&&this.consoleAutoScroll&&requestAnimationFrame(()=>{this.consoleAutoScroll&&this.consolePanel&&(this.consolePanel.scrollTop=this.consolePanel.scrollHeight)})}lintProjectFiles(e,t,n=!1){const s=[],r=new Set,l=a=>{if(r.has(a.id))return;const c=t!==void 0&&a.id===e.activeFileId?t:a.content,d=`${a.category}/${a.name}`;if(Lt(a.lang)){r.add(a.id);const h=this.bridge.lintHdl(a.lang,c);for(const u of h)s.push({...u,file:d,fileId:a.id});return}if(!n&&this.isWaveJsonFile(a)){r.add(a.id);const h=se(c);h.ok||s.push({line:h.line??1,col:h.col??1,severity:"error",code:"STIM-E01",message:h.error,file:d,fileId:a.id})}};for(const a of e.files)a.category==="sources"&&l(a);if(!n){const a=ke(e);a&&l(a);const c=e.files.find(d=>d.id===e.activeFileId);c&&c.category!=="sources"&&l(c)}return s}runDiagnosticsNow(){const e=this.getActiveProject();if(!this.editor||!e){this.diagnostics=[],this.syncActiveRuntimeState(),this.renderDiagnosticsPanel();return}try{const t=performance.now();this.diagnostics=this.lintProjectFiles(e,this.editor.state.doc.toString());const n=(performance.now()-t).toFixed(2);this.debugLog(`lint_project(${e.name}) -> ${this.diagnostics.length} diagnostics in ${n}ms`)}catch{this.diagnostics=[]}this.syncActiveRuntimeState(),this.renderDiagnosticsPanel()}runSimulation(e={}){const t=this.getActiveProject();if(!t)return!1;this.saveCurrentEditorToActiveFile(),e.allowAutoGenerate&&this.setMobilePane("output");const n=this.getOrCreateRuntimeState(t.id);this.captureActiveViewerStates(n);const s=n.classicView,r=n.surferView;let l=[],a=null,c=null,d="",h=!1,u=[],g=[];try{const b=performance.now();g=this.lintProjectFiles(t,void 0,!1);const w=new Set(t.files.filter(k=>k.category==="sources").map(k=>k.id));u=g.filter(k=>k.fileId!==void 0&&w.has(k.fileId));const p=(performance.now()-b).toFixed(2);this.debugMode&&l.push(`[debug] pre-flight lint(${t.name}) -> ${u.length} source diagnostics in ${p}ms via ${this.bridge.isWasmActive()?"WASM: Blood":"JS"}`)}catch{u=[],g=[]}n.portDirs=void 0;const v=u.filter(b=>b.severity==="error"),m=u.filter(b=>b.severity==="warning");for(const b of v){const w=b.file?`${b.file}:${b.line}:${b.col}`:`L${b.line}:${b.col}`;l.push(`[ERROR] ${w} [${b.code}] ${b.message}`)}for(const b of m){const w=b.file?`${b.file}:${b.line}:${b.col}`:`L${b.line}:${b.col}`;l.push(`[WARN] ${w} [${b.code}] ${b.message}`)}if(v.length>0)l.push(`[SIM] Aborted: ${v.length} error(s) found in source files. Fix errors and re-run.`),this.setViewerData(Tt,!1),this.diagnostics=g;else{let b=ke(t);if(!b&&e.allowAutoGenerate){const p=Ke(t);if(p.ok&&p.dut){const k=Cs(p.dut,16),E=this.deduplicateFileName(t,"tests","stimulus.json")||"stimulus.json",C={id:`stim_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:E,category:"tests",lang:"json",content:k,savedContent:k};t.files.push(C),b=C,this.isInlineEmbed||(t.activeFileId=C.id,this.dirtyStructureProjects.add(t.id),this.recomputeProjectDirty(t),this.persistWorkspaceToStorage(),this.wavePreviewOpen=!0,this.renderProjectTabs(),this.renderSidebar(),this.loadFileIntoEditor(C,!1)),l.push(`[STIM] Auto-generated starter ${C.category}/${C.name} from "${p.dut.moduleName}" ports.`),g=this.lintProjectFiles(t,void 0,!1)}}const w=b?se(b.content):null;if(b&&w&&!w.ok){const p=w.line??1,k=w.col??1,E=`${b.category}/${b.name}:${p}:${k}`;l.push(`[ERROR] ${E} [STIM-E01] ${w.error}`),l.push(`[SIM] Aborted: Invalid WaveJSON stimulus in ${b.category}/${b.name}. Fix stimulus and re-run.`),this.setViewerData(Tt,!1),this.diagnostics=g}else{try{const p=Ls(t,void 0,b);if(l.push(...p.logs),d=p.ok&&p.vcd?p.vcd:"",p.ok&&p.vcd){h=!0;const k=performance.now();a=this.bridge.parseVcd(p.vcd);const E=(performance.now()-k).toFixed(2);c=this.buildProbedVcd(t,n,a),this.setViewerData(c,!1),c.signals.length>0&&(s&&this.classicViewer&&this.classicViewer.restoreViewState(s),r&&this.surferViewer&&this.surferViewer.restoreViewState(r)),l.push(`[VCD] Parsed ${a.signals.length} signals (${c.signals.length} probed), endTime=${a.endTime} (${a.timescale}) via ${this.bridge.isWasmActive()?"WASM: Blood":"JS"}.`),this.debugMode&&(l.push(`[debug] parse_vcd(${p.vcd.length} bytes) -> ${a.signals.length} signals in ${E}ms`),l.push(`[debug] sim summary: ok=${p.ok}, cycles=${p.cycles}, duration=${p.durationMs.toFixed(1)}ms`))}else this.setViewerData(Tt,!1),this.debugMode&&l.push(`[debug] sim summary: ok=${p.ok}, cycles=${p.cycles}, duration=${p.durationMs.toFixed(1)}ms`)}catch(p){const k=p instanceof Error?p.message:String(p);l.push(`[SIM] Error: ${k}`),this.setViewerData(Tt,!1)}this.diagnostics=g}}const x=500,S=[...this.consoleLines,...l];if(this.consoleLines=S.length>x?S.slice(S.length-x):S,n.fullVcd=a,n.vcd=c,n.vcdText=d,n.consoleLines=[...this.consoleLines],n.diagnostics=[...this.diagnostics],n.activeTab=this.activeTab,n.hasSimulated=!0,c&&c.signals.length>0&&this.captureActiveViewerStates(n),this.renderProbesPanel(),this.renderConsole(),this.renderDiagnosticsPanel(),this.editor)try{Ut(this.editor)}catch{}return h}async runSynthesis(){const e=this.getActiveProject();if(!e||this.isSynthesizing)return;this.saveCurrentEditorToActiveFile();const t=this.mountGeneration;this.isSynthesizing=!0,this.synthBtn.disabled=!0,this.synthBtn.textContent="Synthesizing...",this.consoleLines.push(`[YOSYS] Starting synthesis for "${e.name}" (${e.defaultLang.toUpperCase()})...`),this.syncActiveRuntimeState(),this.renderConsole(),this.setActiveTab("console"),this.setMobilePane("output");try{const n=await $s(e);if(!this.isConnected||t!==this.mountGeneration)return;if(this.projects.some(s=>s.id===e.id)){const s=this.getOrCreateRuntimeState(e.id),r=[n.output,n.ok?"[YOSYS] Synthesis completed successfully.":"[YOSYS] Synthesis finished with errors."];s.consoleLines.push(...r),s.consoleLines.length>Pt&&s.consoleLines.splice(0,s.consoleLines.length-Pt),this.activeProjectId===e.id&&(this.consoleLines.push(...r),this.consoleLines.length>Pt&&this.consoleLines.splice(0,this.consoleLines.length-Pt))}}catch(n){if(!this.isConnected||t!==this.mountGeneration)return;const s=n instanceof Error?n.message:String(n);if(this.projects.some(r=>r.id===e.id)){const r=this.getOrCreateRuntimeState(e.id),l=`[YOSYS] Synthesis failed: ${s}`;r.consoleLines.push(l),r.consoleLines.length>Pt&&r.consoleLines.splice(0,r.consoleLines.length-Pt),this.activeProjectId===e.id&&(this.consoleLines.push(l),this.consoleLines.length>Pt&&this.consoleLines.splice(0,this.consoleLines.length-Pt))}}finally{this.isSynthesizing=!1,this.isConnected&&t===this.mountGeneration&&(this.synthBtn.textContent="Yosys Synth",this.syncToolbarState(),this.renderConsole())}}renderConsole(){this.consoleEl.textContent=this.consoleLines.join(`
`),this.consoleAutoScroll&&this.consolePanel&&(this.consolePanel.scrollTop=this.consolePanel.scrollHeight),this.syncOutputContextualButtonStates()}jumpToDiagnostic(e){const t=this.getActiveProject();if(!t||!this.editor)return;e.fileId&&e.fileId!==t.activeFileId&&t.files.some(d=>d.id===e.fileId)&&this.selectFile(e.fileId);const n=this.editor.state.doc,s=Math.min(Math.max(1,e.line),n.lines),r=n.line(s),l=Math.max(0,e.col-1),a=Math.min(r.from+l,r.to);this.editorScrollRestoreSeq+=1,this.editor.dispatch({selection:{anchor:a},scrollIntoView:!0}),this.editor.focus(),this.setMobilePane("editor")}renderDiagnosticsPanel(){const e=this.tabButtons.get("diagnostics");if(e&&(e.textContent=this.diagnostics.length>0?`Diagnostics (${this.diagnostics.length})`:"Diagnostics"),this.diagEl.innerHTML="",this.diagnostics.length===0){const s=document.createElement("div");s.className="hdl-pg-diag-empty",s.textContent="0 diagnostics. No lint issues detected.",this.diagEl.appendChild(s),this.syncOutputContextualButtonStates();return}const t=this.diagFilter==="all"?this.diagnostics:this.diagnostics.filter(s=>s.severity===this.diagFilter);if(t.length===0){const s=document.createElement("div");s.className="hdl-pg-diag-empty",s.textContent=`0 ${this.diagFilter} diagnostics.`,this.diagEl.appendChild(s),this.syncOutputContextualButtonStates();return}const n=document.createElement("ul");n.className="hdl-pg-diag-list";for(const s of t){const r=document.createElement("li");r.className="hdl-pg-diag-item",r.title=s.file?`Jump to ${s.file}:${s.line}:${s.col}`:`Jump to L${s.line}:${s.col}`,r.addEventListener("click",()=>this.jumpToDiagnostic(s));const l=document.createElement("span");l.className=`hdl-pg-sev-${s.severity}`,l.textContent=s.severity.toUpperCase();const a=document.createElement("span");a.textContent=s.file?`${s.file}:${s.line}:${s.col}`:`L${s.line}:${s.col}`;const c=document.createElement("span");c.textContent=`[${s.code}] ${s.message}`,r.append(l,a,c),n.appendChild(r)}this.diagEl.appendChild(n),this.syncOutputContextualButtonStates()}observeTheme(){this.themeObserver=new MutationObserver(()=>{var e;(e=this.getActiveViewer())==null||e.redraw()}),this.themeObserver.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]})}}customElements.get("hdl-playground")||customElements.define("hdl-playground",pi);export{pi as H,Mt as _,fi as a,Ke as b,hn as c,fn as d,It as e,bs as p};
