const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const COURSES={
py:{name:"Python for beginners",about:"Start here if you have never coded. You can run the code inside the app (needs internet the first time).",next:["Classes","Files and CSV","Plotting with matplotlib","Debugging","Testing your code"],lessons:[
{t:"Variables and numbers",body:`<p>A <b>variable</b> is a name that stores a value. Python has whole numbers (int), decimals (float), and text (str). Lines starting with # are comments and are ignored.</p><p>Maths works as you expect: + - * / and ** for powers. <code>print()</code> shows a result.</p>`,ex:"Run it. Then change price to 120 and work out the value after a 5% rise (price * 1.05). Print it.",code:`price = 100.0   # a float
shares = 25     # an int
value = price * shares
print("Position value:", value)`},
{t:"Lists and loops",body:`<p>A <b>list</b> holds several values in order: <code>[100, 102, 101]</code>. Count from 0, so the first item is <code>prices[0]</code>. A <b>for loop</b> repeats code for each item. Indent the loop body by 4 spaces.</p>`,ex:"Add up the prices with the loop, then print the average. Next, make a list of daily changes using range(1, len(prices)).",code:`prices = [100, 102, 101, 105]
total = 0
for p in prices:
    total = total + p
print("Average:", total / len(prices))`},
{t:"Functions and if statements",body:`<p>A <b>function</b> packages code you can reuse: <code>def name(inputs):</code> then an indented body, and <code>return</code> sends back a result. An <b>if</b> statement runs code only when a condition is true.</p>`,ex:"Call pct_return with other prices. Then write a function that returns 'up' or 'down'.",code:`def pct_return(old, new):
    return (new - old) / old

r = pct_return(100, 105)
if r > 0:
    print("up", r)
else:
    print("down", r)`},
{t:"Dictionaries and reading errors",body:`<p>A <b>dictionary</b> stores pairs: <code>{"AAPL": 190}</code>, looked up by key. Errors are normal. Read the <b>last line</b> of the message first: NameError (a name you never defined), TypeError (wrong kind of value), IndexError (list position too big), KeyError (missing dictionary key).</p>`,ex:"Run it, then uncomment the last line to see a KeyError. Fix it by using a key that exists.",code:`holdings = {"AAPL": 10, "MSFT": 5}
holdings["TSLA"] = 3
for name, qty in holdings.items():
    print(name, qty)
# print(holdings["GOOG"])`},
{t:"NumPy: fast maths on arrays",body:`<p>NumPy arrays do maths on every value at once, with no loop. Useful methods: <code>.mean()</code>, <code>.std()</code>, <code>.sum()</code>, and <code>np.cumsum</code>. This is the core of the quant tasks in the main plan.</p>`,ex:"Change 0.01 to 0.02 (the volatility) and watch the standard deviation change.",code:`import numpy as np
np.random.seed(1)
returns = np.random.normal(0.0005, 0.01, 252)
print("mean", returns.mean())
print("std", returns.std())
print("final growth", (1 + returns).prod())`},
{t:"pandas: tables of data",body:`<p>A <b>DataFrame</b> is a table. <code>.pct_change()</code> gives returns and <code>.rolling(n).mean()</code> a moving average. The first rows can show NaN (blank) because there is not enough history.</p>`,ex:"Add a 3-day moving average column. Which row first has a value?",code:`import pandas as pd
df = pd.DataFrame({"close": [100, 102, 101, 105, 107]})
df["ret"] = df["close"].pct_change()
df["ma2"] = df["close"].rolling(2).mean()
print(df)`}]},
cpp:{name:"C++ for beginners",about:"For later, when you are comfortable with Python. C++ does not run in the browser: install a compiler (g++ or Visual Studio) and run it on your computer.",next:["Functions","References and pointers","Classes","The STL","Memory and speed"],lessons:[
{t:"Hello C++ and compiling",body:`<p>C++ is <b>compiled</b>: you write a file, a compiler turns it into a program, then you run it. Save the code as <code>main.cpp</code>, then in a terminal run <code>g++ -O2 main.cpp -o main</code> and <code>./main</code> (on Windows: <code>main.exe</code>). Every statement ends in a semicolon. Execution starts at <code>main()</code>.</p>`,ex:"Compile and run it. Change the text, recompile, and run again. Delete one semicolon to read a compiler error.",code:`#include <iostream>
int main() {
    double price = 100.0;
    int shares = 25;
    std::cout << "Value: " << price * shares << std::endl;
    return 0;
}`},
{t:"Vectors and loops",body:`<p>Unlike Python, every variable has a fixed <b>type</b> (int, double, std::string). <code>std::vector&lt;double&gt;</code> is a resizable list. A for loop has three parts: start, condition, step.</p>`,ex:"Compile and run. Then compute the average of the last 3 prices only.",code:`#include <iostream>
#include <vector>
int main() {
    std::vector<double> p = {100, 102, 101, 105};
    double total = 0;
    for (size_t i = 0; i < p.size(); i++) {
        total += p[i];
    }
    std::cout << "Average: " << total / p.size() << std::endl;
}`}]},
r:{name:"R for beginners",about:"Optional. Useful for following the MIT 18.05 course code. Runs in the app (needs internet the first time).",next:["Data frames","Functions","apply family","Plotting","Statistical tests"],lessons:[
{t:"Vectors and basic stats",body:`<p>R is built for statistics. A <b>vector</b> is made with <code>c()</code>. Assign with <code>&lt;-</code>. Functions like <code>mean()</code>, <code>sd()</code>, and <code>sum()</code> work on whole vectors. Indexing starts at <b>1</b>, not 0.</p>`,ex:"Add a fifth price and recompute. Then find prices[2].",code:`prices <- c(100, 102, 101, 105)
print(mean(prices))
print(sd(prices))
rets <- diff(prices) / head(prices, -1)
print(rets)`},
{t:"Data frames and functions",body:`<p>A <b>data frame</b> is a table, with columns accessed by <code>df$col</code>. Functions are written as <code>name &lt;- function(x) {...}</code>, and the last value is returned.</p>`,ex:"Add a column called ma with a moving average of your own.",code:`df <- data.frame(day = 1:4, close = c(100, 102, 101, 105))
pct <- function(old, new) (new - old) / old
df$ret <- c(NA, pct(df$close[-4], df$close[-1]))
print(df)`}]}
};
let cc=null;
function vCourses(){
 if(!cc)return `<div class="card"><h2>Learn the foundations</h2><p>Do Maths first if you are rusty, then Python. Tick lessons off as you go.</p></div>`+['math','py','cpp','r'].map(k=>{const c=COURSES[k];return `<div class="card"><h3>${c.name}</h3><p class="exp">${c.about}</p>${c.lessons.map((l,i)=>`<div class="row" onclick="cc={k:'${k}',i:${i}};render()"><span>${i+1}. ${l.t}</span><span class="d">${(S.cdone||{})[k+i]?'Done':''}</span></div>`).join('')}<p class="exp">More lessons planned: ${c.next.join(', ')}.</p></div>`}).join('');
 const L=COURSES[cc.k].lessons[cc.i],hasCode=L.code!==undefined;
 return `<button class="b g" onclick="cc=null;render()">All courses</button><div class="card"><h2>${L.t}</h2>${L.body}</div><div class="card"><h3>${hasCode?'Try it':'Practice'}</h3>${hasCode?`<p>${L.ex}</p><textarea id="code" spellcheck="false" style="font-family:'IBM Plex Mono',monospace;min-height:170px">${esc(L.code)}</textarea><p>${cc.k=='cpp'?'<span class="exp">Copy this into main.cpp on your computer and compile it.</span>':'<button class="b" onclick="runCode()">Run code</button>'}</p><pre id="out">Output appears here.</pre>`:L.ex}</div>${L.res?`<div class="card"><h3>Free resources and PDFs</h3><ul class="l">${L.res.map(r=>`<li><a href="${r[1]}" target="_blank" rel="noopener">${r[0]}</a></li>`).join('')}</ul></div>`:''}<button class="b" onclick="cdn()">Mark lesson done</button>`}
function cdn(){S.cdone=S.cdone||{};S.cdone[cc.k+cc.i]=1;touch();save();if(COURSES[cc.k].lessons[cc.i+1])cc.i++;else cc=null;render();scrollTo(0,0)}
function runCode(){const c=$('#code').value,o=$('#out');cc.k=='py'?runPy(c,o):runR(c,o)}
async function runPy(code,o){o.textContent='Loading Python (first run can take a while)...';let b='';try{if(!window.py){await new Promise((r,j)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';s.onload=r;s.onerror=j;document.head.appendChild(s)});window.py=await loadPyodide()}
py.setStdout({batched:s=>b+=s+'\n'});py.setStderr({batched:s=>b+=s+'\n'});await py.loadPackagesFromImports(code);await py.runPythonAsync(code);o.textContent=b||'(no output)'}catch(e){o.textContent=b+String(e)}}
async function runR(code,o){o.textContent='Loading R (first run can take a while)...';try{if(!window.wr){const m=await import('https://webr.r-wasm.org/latest/webr.mjs');window.wr=new m.WebR();await window.wr.init()}const sh=await new window.wr.Shelter();const r=await sh.captureR(code);o.textContent=r.output.map(x=>x.data).join('\n')||'(no output)';sh.purge()}catch(e){o.textContent='Could not run R here: '+e}}

COURSES.math={name:"Maths foundations (A-level style)",about:"Algebra, functions, geometry, trigonometry, calculus and statistics: the maths behind quant work. Do these before the quant plan if you are rusty. Mechanics (forces and motion) is not needed for quant work, so it is left out.",next:["Sequences and series","Exponentials and logs in depth","Partial derivatives","Differential equations","Matrices"],lessons:[
{t:"Algebra essentials",body:`<p>Algebra is rearranging equations without changing their truth: do the same thing to both sides. Key skills: expand brackets <code>(x+2)(x+3) = x²+5x+6</code>, factorise (the reverse), and solve <b>quadratics</b> <code>ax²+bx+c=0</code> with <code>x = (−b ± √(b²−4ac)) / 2a</code>.</p><p><b>Powers:</b> a^m × a^n = a^(m+n); (a^m)^n = a^(mn); a^(−n) = 1/a^n; a^(1/2) = √a. <b>Logs</b> undo powers: log(xy) = log x + log y; log(x^n) = n log x. Compound growth uses both.</p>`,ex:`<p>Try: (1) solve 2x + 5 = 17. (2) factorise x²−5x+6. (3) solve x²−4x−5=0. (4) simplify 2³ × 2⁴. (5) £1,000 grows 5% a year: write the value after t years.</p><details><summary>Answers</summary>(1) x=6. (2) (x−2)(x−3). (3) x=5 or x=−1. (4) 2⁷=128. (5) 1000 × 1.05^t.</details>`,res:[["Khan Academy: Algebra","https://www.khanacademy.org/math/algebra"],["Khan Academy: Algebra 2","https://www.khanacademy.org/math/algebra2"],["OpenStax: Algebra and Trigonometry (free PDF)","https://openstax.org/details/books/algebra-and-trigonometry-2e"],["Paul's Online Math Notes","https://tutorial.math.lamar.edu"]]},
{t:"Functions and graphs",body:`<p>A <b>function</b> f turns each input x into one output f(x). The <b>domain</b> is allowed inputs; the <b>range</b> is possible outputs. The <b>inverse</b> f⁻¹ undoes f. A straight line is y = mx + c (m = slope, c = where it crosses the y-axis).</p><p>Two functions matter hugely in finance: the exponential <code>eˣ</code> (continuous growth, e ≈ 2.718) and its inverse, the natural log <code>ln x</code>. Log returns use ln.</p>`,ex:`<p>Try: (1) If f(x)=3x²−2, find f(4). (2) Find the inverse of f(x)=2x+6. (3) Line through (0,1) and (2,5): find m and c. (4) Evaluate ln(e³).</p><details><summary>Answers</summary>(1) 46. (2) f⁻¹(x)=(x−6)/2. (3) m=2, c=1: y=2x+1. (4) 3.</details>`,res:[["Khan Academy: Precalculus","https://www.khanacademy.org/math/precalculus"],["OpenStax: Precalculus (free PDF)","https://openstax.org/details/books/precalculus-2e"]]},
{t:"Coordinate geometry and trigonometry",body:`<p>Distance between (x₁,y₁) and (x₂,y₂) is √((x₂−x₁)²+(y₂−y₁)²). In a right triangle: <b>sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent</b>. Always true: <code>sin²θ + cos²θ = 1</code>.</p><p>Angles can be in degrees or <b>radians</b> (180° = π radians). Calculus and Python (np.sin) use radians. Trigonometry shows up in cycles and in Fourier analysis of signals.</p>`,ex:`<p>Try: (1) distance from (1,2) to (4,6). (2) convert 90° to radians. (3) If sin θ = 0.6 and θ is acute, find cos θ. (4) sketch y = sin x from 0 to 2π.</p><details><summary>Answers</summary>(1) 5. (2) π/2. (3) cos θ = 0.8 (since 0.36+0.64=1). (4) one smooth wave: up to 1 at π/2, zero at π, down to −1 at 3π/2.</details>`,res:[["Khan Academy: Trigonometry","https://www.khanacademy.org/math/trigonometry"],["Paul's Online Math Notes: Trig","https://tutorial.math.lamar.edu"]]},
{t:"Differentiation",body:`<p>The <b>derivative</b> f′(x) is the slope of f at x: how fast the output changes as the input changes. In finance this is sensitivity (an option's delta is a derivative).</p><p><b>Rules:</b> power: d/dx xⁿ = n·xⁿ⁻¹. Constant multiple: d/dx 3x² = 6x. Sum: differentiate each term. d/dx eˣ = eˣ; d/dx ln x = 1/x. <b>Chain rule:</b> d/dx f(g(x)) = f′(g(x))·g′(x). <b>Product rule:</b> (uv)′ = u′v + uv′. A maximum or minimum is where f′(x) = 0.</p>`,ex:`<p>Try: (1) differentiate 3x²+2x+7. (2) differentiate e^(2x). (3) differentiate (x²+1)³. (4) find where x²−6x+5 has its minimum.</p><details><summary>Answers</summary>(1) 6x+2. (2) 2e^(2x). (3) 3(x²+1)²·2x = 6x(x²+1)². (4) 2x−6=0, so x=3 (value −4).</details>`,res:[["Khan Academy: Calculus 1","https://www.khanacademy.org/math/calculus-1"],["3Blue1Brown: Essence of calculus","https://www.3blue1brown.com/topics/calculus"],["MIT OCW 18.01SC Single Variable Calculus","https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/"],["OpenStax: Calculus Volume 1 (free PDF)","https://openstax.org/details/books/calculus-volume-1"]]},
{t:"Integration",body:`<p><b>Integration</b> is the reverse of differentiation, and also the area under a curve. Key rule: <code>∫ xⁿ dx = xⁿ⁺¹/(n+1) + C</code> (n ≠ −1). Also ∫ eˣ dx = eˣ + C and ∫ 1/x dx = ln|x| + C.</p><p>A <b>definite integral</b> from a to b is F(b) − F(a), where F is an antiderivative. In probability, the expected value of a continuous variable is an integral, and probabilities are areas under the density curve.</p>`,ex:`<p>Try: (1) ∫ (3x²+2) dx. (2) ∫₀² x dx. (3) the area under y=x² from 0 to 3.</p><details><summary>Answers</summary>(1) x³+2x+C. (2) [x²/2] from 0 to 2 = 2. (3) [x³/3] from 0 to 3 = 9.</details>`,res:[["Khan Academy: Calculus 1","https://www.khanacademy.org/math/calculus-1"],["MIT OCW 18.01SC","https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/"],["OpenStax: Calculus Volume 1 (free PDF)","https://openstax.org/details/books/calculus-volume-1"]]},
{t:"Statistics foundations",body:`<p><b>Mean</b> = sum/n. <b>Median</b> = middle value. <b>Variance</b> = average squared distance from the mean, and <b>standard deviation</b> is its square root. For a sample, divide by n−1 rather than n. <b>Correlation</b> (−1 to +1) measures how closely two variables move together.</p><p>Your Library tab includes the full MIT 18.05 probability and statistics course PDFs, which is the best next step.</p>`,ex:`<p>Try: data 2, 4, 4, 4, 5, 5, 7, 9. Find the mean and population standard deviation.</p><details><summary>Answers</summary>Mean = 5. Squared distances: 9,1,1,1,0,0,4,16 = 32; 32/8 = 4; standard deviation = 2.</details>`,res:[["Khan Academy: Statistics and probability","https://www.khanacademy.org/math/statistics-probability"],["OpenStax: Introductory Statistics (free PDF)","https://openstax.org/details/books/introductory-statistics-2e"]]}
]};
