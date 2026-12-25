<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Owlert: website and API monitoring</title>
<meta name="claude:search" content="Owlert is a landing page for a website and API uptime monitoring service. It has home, features, pricing, log in and sample dashboard pages for monitors, incidents, analytics and status pages. Black, ember orange and gold design with dark and light modes.">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="icon" href="logo.png"><link rel="apple-touch-icon" href="logo.png"><link rel="stylesheet" href="style.css"></head><body>

<div id="ld" onclick="this.remove()" aria-hidden="true"><div class="o"><i></i><i></i><img id="li" alt=""></div><b>OWLERT</b><span>Always watching. Always alert.</span><u></u></div>
<nav class="w"><img src="logo.png" alt=""><b>OWLERT</b><a class="l" href="#home">Home</a><a class="l" href="#features">Features</a><a class="l" href="#pricing">Pricing</a><a class="l" href="#overview">Dashboard</a><a class="l" href="#login">Log in</a><button id="th">Light / Dark</button></nav>
<main class="w">
<div class="pg" id="p-home">
<header>
<div id="gz"><span class="stk">dropping soon ✦</span>
<img id="bud" src="mascot.svg" alt="Owlert mascot, a cute owl wearing headphones">
<h1>Your site’s bestie.<br>Zero sleep.</h1>
<p>Owlert watches your websites and APIs, double-checks the drama, then tells you what’s up.</p>
<div class="act"><a class="btn p" href="#signup">Preview early access</a><a class="btn" href="#overview">Have a look</a></div>
<div id="chat" aria-label="Example chat"></div><small class="mu">Pretend chat. Version one sends email alerts.</small></div>
</header>
<section id="how"><h2>Checked twice before you’re woken</h2><p class="mu">One failed request isn’t always an outage.</p>
<ol><li><b>Add a website or API.</b> Paste its address.</li><li><b>Owlert checks it on a schedule.</b> Availability and response time are recorded.</li><li><b>A failure is verified.</b> Failed checks are repeated before an outage is declared.</li><li><b>You get an email.</b> The incident is logged with its history.</li></ol></section>
<section><h2>Confidence in every connection</h2><div class="g">
<div class="c"><h3>Clear incidents</h3><p class="mu">See what failed, when it started and when it recovered.</p></div>
<div class="c"><h3>Client workspace</h3><p class="mu">Keep every client’s websites organised in one place.</p></div>
<div class="c"><h3>Status pages</h3><p class="mu">Share service health and reports with the people who rely on you.</p></div></div></section>
<section><h2>Built for people who look after websites</h2><div class="g">
<div class="c"><h3>Developers</h3><p class="mu">Keep an eye on apps and APIs after every release.</p></div>
<div class="c"><h3>Freelancers and agencies</h3><p class="mu">Watch every client site from one workspace.</p></div>
<div class="c"><h3>Online stores and startups</h3><p class="mu">Find out when checkout or a service stops responding.</p></div></div></section>
<section><h2>Questions</h2><details><summary>What can I monitor?</summary><p class="mu">Websites and APIs.</p></details>
<details><summary>How are false alerts reduced?</summary><p class="mu">Failed checks are repeated before an outage is declared.</p></details>
<details><summary>How will I be notified?</summary><p class="mu">By email in the first version.</p></details></section></div>
<div class="pg" id="p-features"><section><h2>Features</h2><div class="g" id="fg"></div></section></div>
<div class="pg" id="p-pricing"><section><h2>Plans that grow with you</h2><p class="mu">Pricing will be announced before launch.</p><div class="g" id="pg"></div></section></div>
<div class="pg" id="p-login"><div class="au c"><h2 id="at">Log in</h2><form id="af"><input type="email" required placeholder="Email" aria-label="Email"><input type="password" required placeholder="Password" aria-label="Password"><button class="p" id="ab">Log in</button></form><p class="mu" id="am" role="status">Preview only. Don’t enter a real password.</p><a id="as" href="#signup">Create an account</a></div></div>
<div class="pg" id="p-dash"><div class="tabs" id="tabs"></div><div id="ov"><section id="demo" class="app" aria-label="Sample dashboard"><h2>Overview</h2><p class="mu">Sample data, not live monitoring.</p>
<div class="st"><div>Total monitors<strong id="t">24</strong></div><div>Operational<strong>23</strong></div><div>Avg. response<strong>142ms</strong></div><div>Active incidents<strong>1</strong></div></div>
<ul id="list">
<li><div>Main Website<small>example.com</small></div><span class="s ok">● Operational</span></li>
<li><div>Payment API<small>api.example.com</small></div><span class="s ok">● Operational</span></li>
<li><div>Customer Portal<small>portal.example.com</small></div><span class="s wa">▲ Degraded</span></li></ul>
<form id="f"><input id="u" required placeholder="yoursite.com" aria-label="Website or API address"><button class="p">Add monitor</button></form>
<p id="m" class="mu" role="status"></p></section>
</div><div class="app" id="view"></div></div>
</main><footer>OWLERT. Confidence in every connection.</footer><script src="app.js"></script></body></html>
