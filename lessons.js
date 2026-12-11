// Full in-app lessons, keyed by day index (0 = Day 1). Add more here.
const LESSONS={
0:`<h4>The idea</h4><p>Expected value (EV) is what a bet pays on average if you could repeat it forever. Multiply each outcome by its probability, then add them up. A trader's job is to find bets where the EV is positive after costs, and take them many times.</p>
<h4>Worked example</h4><p>You win $10 with probability 0.3 and lose $4 with probability 0.7.<br>EV = 0.3 × 10 + 0.7 × (−4) = 3 − 2.8 = <b>+$0.20</b> per bet.<br>You will lose most individual bets. The profit appears only over many repeats.</p>
<h4>Variance: how bumpy the ride is</h4><p>Variance measures how far outcomes typically sit from the EV. Two bets can have the same EV and very different risk. A positive-EV bet that is too big can still bankrupt you before the average has time to work, which is why bet sizing (Day 18) matters.</p>
<h4>Try it in Python</h4><pre>import numpy as np
rolls = np.random.randint(1, 7, 10000)   # 10,000 die rolls
pnl = np.where(rolls >= 5, 3, -1)        # win 3 on a 5 or 6, else lose 1
print(pnl.mean())                        # should be close to 0.33</pre>
<h4>Your Task 1 answer path</h4><p>P(5 or 6) = 2/6 = 1/3. EV = (1/3)×3 + (2/3)×(−1) = 1 − 0.667 = +$0.33. If your simulation prints something near 0.33, you have it right.</p>
<h4>Common mistakes</h4><p>Forgetting that the probabilities must add to 1. Ignoring the losing outcomes. Thinking a positive EV means you will win soon.</p>`,
1:`<h4>The idea</h4><p>Conditional probability P(A|B) means "the chance of A, given that B happened". Bayes' rule lets you reverse it: if you know how likely the evidence is when A is true, you can find how likely A is given the evidence.</p>
<p><b>P(A|B) = P(B|A) × P(A) / P(B)</b></p>
<h4>Worked example (use the 10,000-people table)</h4><p>A disease affects 1% of people. A test catches 99% of cases and wrongly flags 1% of healthy people.<br>Of 10,000 people: 100 are sick, 9,900 are healthy.<br>True positives: 99% of 100 = 99. False positives: 1% of 9,900 = 99.<br>Chance you are sick given a positive test = 99 / (99 + 99) = <b>50%</b>.<br>The lesson: when the thing you are looking for is rare, even a good test gives many false alarms.</p>
<h4>Trading version</h4><p>Suppose a signal fires before 60% of rallies, but also fires before 20% of non-rallies, and rallies happen 30% of the time. Then P(rally | signal) = 0.6×0.3 / (0.6×0.3 + 0.2×0.7) = 0.18 / 0.32 = 56%.</p>
<h4>Python function (Task 2)</h4><pre>def bayes(prior, likelihood, false_pos):
    evidence = likelihood * prior + false_pos * (1 - prior)
    return likelihood * prior / evidence

print(bayes(0.01, 0.99, 0.01))   # 0.5</pre>
<h4>Common mistakes</h4><p>Confusing P(A|B) with P(B|A). Ignoring the base rate (the prior).</p>`,
2:`<h4>The idea</h4><p>A distribution describes how likely each outcome is. Key numbers: the <b>mean</b> (centre), the <b>standard deviation</b> (typical spread; variance is its square), <b>skew</b> (lopsidedness), and <b>kurtosis</b> (how heavy the tails are).</p>
<h4>The normal distribution</h4><p>The bell curve. About 68% of values fall within 1 standard deviation of the mean, 95% within 2, and 99.7% within 3. A move of 5 standard deviations should happen about once in 3.5 million days on one side.</p>
<h4>Why fat tails matter</h4><p>Real market returns have far more extreme days than a normal curve predicts. If you assume normality, you underestimate crash risk. In scipy, kurtosis is reported as <i>excess</i> kurtosis: 0 for a normal distribution, above 0 for fat tails.</p>
<h4>Try it in Python</h4><pre>import numpy as np, matplotlib.pyplot as plt
from scipy import stats
x = np.random.normal(0, 1, 10000)
plt.hist(x, bins=60); plt.show()
print(x.mean(), x.std(), stats.skew(x), stats.kurtosis(x))</pre>
<p>Now repeat with real stock returns (Day 6) and compare the kurtosis. It will be well above 0.</p>
<h4>Common mistakes</h4><p>Assuming returns are normal. Mixing up variance and standard deviation.</p>`,
3:`<h4>Set up Python</h4><p>1. Install Python 3.11 or newer from python.org (tick "Add to PATH" on Windows).<br>2. Open a terminal in a project folder and create a private environment:</p>
<pre>python -m venv venv
venv\\Scripts\\activate        (Windows)
source venv/bin/activate     (Mac/Linux)
pip install numpy pandas matplotlib scipy statsmodels jupyter
jupyter notebook</pre>
<p>Jupyter opens in your browser. Create a notebook and type code into cells; press Shift+Enter to run a cell.</p>
<h4>NumPy arrays</h4><p>An array holds many numbers and does maths on all of them at once. This is called <b>vectorising</b>, and it is much faster than a Python loop.</p>
<pre>import numpy as np
a = np.arange(1, 6)      # [1 2 3 4 5]
print(a * 2)             # [ 2  4  6  8 10]
print((a ** 2).sum())    # 55</pre>
<h4>Loop vs vectorised (Task 2 and 3)</h4><pre>n = np.arange(1_000_000)
%timeit sum(int(i)**2 for i in n)   # slow loop-style
%timeit (n.astype(np.int64)**2).sum()  # fast</pre>
<p>Expect the second to be dozens of times faster.</p>
<h4>Common mistakes</h4><p>Forgetting to activate the environment. Installing packages in the wrong Python.</p>`,
4:`<h4>The idea</h4><p>pandas gives you a <b>DataFrame</b>, a table with labelled columns. For prices, make the dates the index so you can slice, resample, and compute rolling statistics easily.</p>
<h4>Get data (Task 1)</h4><pre>pip install yfinance
import yfinance as yf
df = yf.download("AAPL", start="2020-01-01")
df.columns = df.columns.get_level_values(0)  # tidies columns if they look doubled
print(df.head())</pre>
<p>If downloading fails, get a CSV from Yahoo Finance and use <code>pd.read_csv("file.csv", index_col=0, parse_dates=True)</code>.</p>
<h4>Core moves</h4><pre>df["Close"]                         # one column
df.loc["2021-01-01":"2021-06-30"]   # slice by date
df["Close"].rolling(20).mean()      # 20-day moving average (Task 2)
df["Close"].resample("W").last()    # weekly closes (Task 3)
df.isna().sum()                     # count missing values per column</pre>
<h4>Plot (Task 2)</h4><pre>ax = df["Close"].plot()
df["Close"].rolling(20).mean().plot(ax=ax)</pre>
<h4>Common mistakes</h4><p>Dates stored as text instead of a date index. The first 19 rolling values are NaN (blank); that is normal.</p>`
};
