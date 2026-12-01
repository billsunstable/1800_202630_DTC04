import{p as n,r as e}from"./authentication-ChDSUT2T.js";class s extends HTMLElement{constructor(){super(),this.renderNavbar(),this.renderAuthControls()}renderNavbar(){this.innerHTML=`
            <!-- Navbar: single source of truth -->
    <nav class="navbar navbar-expand-lg bg-white border-bottom shadow-sm py-3">
        <div class="container">
            <!-- Brand (Using utility classes instead of <h4> fixes vertical alignment) -->
            <a class="navbar-brand fw-bold fs-4 text-primary" href="main.html">
                Time Management
            </a>

            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <!-- Added gap-lg-3 for cleaner link spacing -->
                <ul class="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-lg-3 fw-medium">
                    <li class="nav-item">
                        <a class="nav-link" href="main.html">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="tasks.html">Tasks</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="calendar.html">Calendar</a>
                    </li>
                </ul>

                <!-- Kept your exact ID and placeholder structure intact -->
                <div id="authControls" class="d-flex align-items-center">
                    <div class="btn btn-outline-danger btn-sm px-3"
                        style="visibility: hidden; min-width: 80px;">
                        Log out
                    </div>
                </div>
            </div>
        </div>
    </nav>
        `}renderAuthControls(){const t=this.querySelector("#authControls");t.innerHTML='<div class="btn btn-outline-dark" style="visibility: hidden; min-width: 80px;">Log out</div>',n(function(a){a?(t.innerHTML='<button class="btn btn-outline-dark" id="signOutBtn" type="button" style="min-width: 80px;">Log out</button>',t.querySelector("#signOutBtn").addEventListener("click",e)):t.innerHTML='<a class="btn btn-outline-light" id="loginBtn" href="/login.html" style="min-width: 80px;">Log in</a>'})}}customElements.define("site-navbar",s);
