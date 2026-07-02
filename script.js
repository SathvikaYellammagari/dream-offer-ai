let codingData = "";
let aptitudeData = "";
let interviewData = "";

function hideAll() {

    document.getElementById("homePage").style.display = "none";

    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

}

function showPage(id) {

    hideAll();

    document.getElementById(id).style.display = "block";

}

function signup() {

    let email = document.getElementById("signupEmail").value.trim();

    let pass = document.getElementById("signupPass").value;

    let confirm = document.getElementById("signupConfirm").value;

    if (email == "" || pass == "" || confirm == "") {

        alert("Fill all fields");

        return;

    }

    if (pass != confirm) {

        alert("Passwords not matching");

        return;

    }

    localStorage.setItem("user", JSON.stringify({

        email: email,

        pass: pass

    }));

    alert("Account Created");

    showPage("loginPage");

}

function login() {

    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {

        alert("Please Signup First");

        return;

    }

    let email = document.getElementById("loginEmail").value.trim();

    let pass = document.getElementById("loginPass").value;

    if (email == user.email && pass == user.pass) {

        showPage("dashboardPage");

    }

    else {

        alert("Invalid Login");

    }

}

function logout() {

    location.reload();

}

function showCoding() {

    document.getElementById("details").innerHTML =

        "<h3>Coding Questions</h3><br>" +

        codingData;

}

function showAptitude() {

    document.getElementById("details").innerHTML =

        "<h3>Aptitude Practice</h3><br>" +

        aptitudeData;

}

function showInterview() {

    document.getElementById("details").innerHTML =

        "<h3>Interview Questions</h3><br>" +

        interviewData;

}

function runAgent() {

    let company = document

        .getElementById("company")

        .value

        .trim()

        .toLowerCase();

    let output = "";

    if (company == "") {

        alert("Enter Company Name");

        return;

    }
        if (company == "google") {

        codingData = `
1. Two Sum<br>
2. Trees<br>
3. Graphs<br>
4. Dynamic Programming
`;

        aptitudeData = `
Probability<br>
Percentages<br>
Logical Reasoning
`;

        interviewData = `
Tell me about yourself<br>
Why Google?<br>
System Design
`;

        output = `
<h2>GOOGLE</h2>

<h3>Company Overview</h3>
Google works in Search, Cloud, AI, Android.

<h3>Eligibility</h3>
Bachelor Degree<br>
Strong DSA<br>
Good Projects

<h3>Required Skills</h3>
DSA<br>
Algorithms<br>
System Design<br>
Java / Python / C++

<h3>Hiring Process</h3>
Resume Screening<br>
Online Assessment<br>
Technical Interview<br>
Hiring Committee<br>

<button onclick="showCoding()">Coding Questions</button>

<button onclick="showAptitude()">Aptitude Topics</button>

<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;

    }

    else if (company == "amazon") {

        codingData = `
1. Arrays<br>
2. Strings<br>
3. Trees<br>
4. Hash Maps
`;

        aptitudeData = `
Quantitative Aptitude<br>
Logical Reasoning
`;

        interviewData = `
Tell me about yourself<br>
Leadership Principles<br>
Project Discussion
`;

        output = `
<h2>AMAZON</h2>

<h3>Company Overview</h3>
Amazon is a global leader in E-commerce and AWS.

<h3>Eligibility</h3>
Bachelor Degree

<h3>Required Skills</h3>
DSA<br>
OOP<br>
Leadership Principles

<h3>Hiring Process</h3>
Resume Screening<br>
Online Assessment<br>
Technical Interviews<br>
HR Interview
<br>




<button onclick="showCoding()">Coding Questions</button>

<button onclick="showAptitude()">Aptitude Topics</button>

<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;

    }

    else if (company == "microsoft") {

        codingData = `
1. Arrays<br>
2. Linked Lists<br>
3. Trees<br>
4. Dynamic Programming
`;

        aptitudeData = `
Probability<br>
Percentages<br>
Logical Reasoning
`;

        interviewData = `
Tell me about yourself<br>
OOP Concepts<br>
Explain your Project
`;

        output = `
<h2>MICROSOFT</h2>

<h3>Company Overview</h3>
Microsoft develops Cloud, AI and Software products.

<h3>Eligibility</h3>
Bachelor Degree

<h3>Required Skills</h3>
DSA<br>
OOP<br>
Operating Systems<br>
Cloud Basics

<h3>Hiring Process</h3>
Resume Screening<br>
Coding Test<br>
Technical Interviews<br>
HR Interview

<button onclick="showCoding()">Coding Questions</button>

<button onclick="showAptitude()">Aptitude Practice</button>

<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;

    }

    else if (company == "tcs") {

        codingData = `
1. Arrays<br>
2. Strings<br>
3. SQL<br>
4. Basic Programming
`;

        aptitudeData = `
Quantitative Aptitude<br>
Verbal Ability<br>
Logical Reasoning
`;

        interviewData = `
Tell me about yourself<br>
Why TCS?<br>
Explain your Final Year Project
`;

        output = `
<h2>TCS</h2>

<h3>Company Overview</h3>
TCS is one of India's largest IT service companies.

<h3>Eligibility</h3>
Bachelor Degree

<h3>Required Skills</h3>
Java<br>
SQL<br>
Communication Skills

<h3>Hiring Process</h3>
Resume Screening<br>
Online Test<br>
Technical Interview<br>
HR Interview

<button onclick="showCoding()">Coding Questions</button>

<button onclick="showAptitude()">Aptitude Practice</button>

<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;

    }

    else if (company == "infosys") {

        codingData = `
1. Arrays<br>
2. OOP Programs<br>
3. SQL Queries<br>
4. Java Basics
`;

        aptitudeData = `
Probability<br>
Puzzles<br>
Logical Reasoning
`;

        interviewData = `
Introduce Yourself<br>
Why Infosys?<br>
Project Discussion
`;

        output = `
<h2>INFOSYS</h2>

<h3>Company Overview</h3>
Infosys provides IT consulting and digital services.

<h3>Eligibility</h3>
Bachelor Degree

<h3>Required Skills</h3>
Java<br>
Python<br>
SQL

<h3>Hiring Process</h3>
Online Test<br>
Technical Interview<br>
HR Interview

<button onclick="showCoding()">Coding Questions</button>

<button onclick="showAptitude()">Aptitude Practice</button>

<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;
    }
        else if (company == "wipro") {

        codingData = `
1. Arrays<br>
2. Strings<br>
3. OOP<br>
4. SQL
`;

        aptitudeData = `
Quantitative Aptitude<br>
Logical Reasoning<br>
Verbal Ability
`;

        interviewData = `
Tell me about yourself<br>
Why Wipro?<br>
Project Discussion
`;

        output = `
<h2>WIPRO</h2>

<h3>Company Overview</h3>
Wipro is a leading IT services and consulting company.

<h3>Eligibility</h3>
Bachelor Degree

<h3>Required Skills</h3>
Java<br>
Python<br>
SQL<br>
Communication Skills

<h3>Hiring Process</h3>
Online Assessment<br>
Technical Interview<br>
HR Interview

<button onclick="showCoding()">Coding Questions</button>
<button onclick="showAptitude()">Aptitude Practice</button>
<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;

    }

    else if (company == "accenture") {

        codingData = `
1. Arrays<br>
2. Strings<br>
3. SQL<br>
4. Java
`;

        aptitudeData = `
Probability<br>
Logical Reasoning<br>
English
`;

        interviewData = `
Tell me about yourself<br>
Why Accenture?<br>
Project Discussion
`;

        output = `
<h2>ACCENTURE</h2>

<h3>Company Overview</h3>
Accenture is a global IT consulting company.

<h3>Eligibility</h3>
Bachelor Degree

<h3>Required Skills</h3>
Java<br>
SQL<br>
Communication Skills

<h3>Hiring Process</h3>
Assessment<br>
Technical Interview<br>
HR Interview

<button onclick="showCoding()">Coding Questions</button>
<button onclick="showAptitude()">Aptitude Practice</button>
<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;

    }

    else if (company == "ibm") {

        codingData = `
1. Arrays<br>
2. Linked Lists<br>
3. Trees<br>
4. SQL
`;

        aptitudeData = `
Logical Reasoning<br>
Probability<br>
Quantitative Aptitude
`;

        interviewData = `
Tell me about yourself<br>
Cloud Basics<br>
Project Discussion
`;

        output = `
<h2>IBM</h2>

<h3>Company Overview</h3>
IBM works in Cloud, AI and Enterprise Software.

<h3>Eligibility</h3>
Bachelor Degree

<h3>Required Skills</h3>
Java<br>
Cloud Basics<br>
SQL

<h3>Hiring Process</h3>
Coding Test<br>
Technical Interview<br>
HR Interview

<button onclick="showCoding()">Coding Questions</button>
<button onclick="showAptitude()">Aptitude Practice</button>
<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;

    }

    else if (company == "cognizant") {

        codingData = `
1. Arrays<br>
2. Strings<br>
3. SQL<br>
4. OOP
`;

        aptitudeData = `
Probability<br>
Logical Reasoning<br>
English
`;

        interviewData = `
Introduce Yourself<br>
Why Cognizant?<br>
Project Questions
`;

        output = `
<h2>COGNIZANT</h2>

<h3>Company Overview</h3>
Cognizant provides IT services and consulting.

<h3>Eligibility</h3>
Bachelor Degree

<h3>Required Skills</h3>
Java<br>
Python<br>
SQL

<h3>Hiring Process</h3>
Assessment<br>
Technical Interview<br>
HR Interview

<button onclick="showCoding()">Coding Questions</button>
<button onclick="showAptitude()">Aptitude Practice</button>
<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;

    }

    else if (company == "capgemini") {

        codingData = `
1. Arrays<br>
2. SQL<br>
3. Java<br>
4. OOP
`;

        aptitudeData = `
Logical Reasoning<br>
Quantitative Aptitude<br>
English
`;

        interviewData = `
Tell me about yourself<br>
Why Capgemini?<br>
Project Discussion
`;

        output = `
<h2>CAPGEMINI</h2>

<h3>Company Overview</h3>
Capgemini is a multinational IT services company.

<h3>Eligibility</h3>
Bachelor Degree

<h3>Required Skills</h3>
Java<br>
SQL<br>
Communication Skills

<h3>Hiring Process</h3>
Assessment<br>
Technical Interview<br>
HR Interview

<button onclick="showCoding()">Coding Questions</button>
<button onclick="showAptitude()">Aptitude Practice</button>
<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;

    }

    else {

        codingData = `
Coding questions will be updated soon.
`;

        aptitudeData = `
Aptitude practice will be updated soon.
`;

        interviewData = `
Interview questions will be updated soon.
`;

        output = `
<h2>${company.toUpperCase()}</h2>

<h3>Company Overview</h3>
Information will be updated soon.

<h3>Eligibility</h3>
CGPA must be greater than 9

<h3>Required Skills</h3>
Programming Skills

<h3>Hiring Process</h3>
Online Test<br>
Technical Interview<br>
HR Interview

<button onclick="showCoding()">Coding Questions</button>
<button onclick="showAptitude()">Aptitude Practice</button>
<button onclick="showInterview()">Interview Questions</button>

<div id="details"></div>
`;

    }

    document.getElementById("overview").innerHTML = output;

}