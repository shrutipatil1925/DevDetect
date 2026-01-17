const searchForm = document.querySelector('#searchForm');
const userInput = document.querySelector("#searchInput");
const profileContainer = document.querySelector(".profile-container");



async function fetchUserName(){
    const userName = userInput.value;

    try{
        let fetchName = await fetch(`https://api.github.com/users/${userName}`);
        
        if(!fetchName.ok){
            profileContainer.textContent = "User Not Found";
            return;
        }

        let userData = await fetchName.json();
        renderData(userData);
    }
    catch(err){
        console.log("Error :",err);
    }
}

searchForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    fetchUserName();
});

function renderData(userData){
    const avtar = document.querySelector(".avtar");
    const name = document.querySelector('.name');
    const joinDate = document.querySelector('[joinDate]');
    const profileLink = document.querySelector('[profileLink]');
    const biopara = document.querySelector('.biopara');
    const respo = document.querySelector('#repos');
    const follower = document.querySelector('#follower');
    const following = document.querySelector('#following');
    const location = document.querySelector('#location');
    const website = document.querySelector('#websiteInfo');
    const twitter = document.querySelector('#twitterInfo');
    const company = document.querySelector('#companyInfo');

    console.log(userData);
    
    const datestr = userData.created_at;
    const date = new Date(datestr);
    const options = {day : 'numeric' , month : 'short' , year : 'numeric'};
    const formatted = date.toLocaleDateString('en-US', options);
    const displayDate = (" Joined " + formatted);

    avtar.src=userData.avatar_url;
    name.textContent = userData.name || userData.login || "Unknown";
    joinDate.innerHTML = displayDate;
    profileLink.textContent = `@${userData.login}`;
    profileLink.href = `https://github.com/${userData.login}`; 
    biopara.innerHTML = userData.bio || "Null"; 
    respo.innerHTML = userData.public_repos;
    follower.innerHTML = userData.followers;
    following.innerHTML = userData.following;
    website.innerHTML = userData.blog || "Not available";
    website.href = `https://github.com/${userData.blog}`;
    twitter.innerHTML = userData.twitter_username || "Not available";
    twitter.href = `https://github.com/${userData.twitter_username }`;
    company.innerHTML = userData.company || "Not available";
    location.innerHTML=userData.location || "Unkown";

    
}

//modes

const displayMode = document.querySelector(".displayMode");
const modebtn = document.querySelector("#modebtn");
const modeName = document.querySelector("#modeName");
const body = document.body;

function applyTheme(theme){
    if(theme === "dark"){
        body.classList.add("dark");
        modeName.innerText = "Dark";
        modebtn.src = "darkmode.jpg";
    }
    else{
        body.classList.remove("dark");
        modeName.innerText = "Light";
        modebtn.src = "lightmode.jpg";
    }
    localStorage.setItem("theme", theme);
}

modebtn.addEventListener("click",()=>{
    const isDark = document.body.classList.contains("dark");
    applyTheme(isDark ? "light" : "dark");

    // const isDark = body.classList.toggle('dark-mode');
    // body.classList.toggle('light-mode', !isDark);
});

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);