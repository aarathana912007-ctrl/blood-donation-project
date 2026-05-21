let donors = [];

let alarm = document.getElementById("alarmSound");

/* LOGIN */

function login(){

    let username = document.getElementById("username").value.trim();

    let password = document.getElementById("password").value.trim();

    if(username === "admin" && password === "1234"){

        document.getElementById("loginPage").style.display = "none";

        document.getElementById("mainWebsite").style.display = "block";

        setTimeout(function(){

            alarm.play();

        },2000);

    }

    else{

        alert("❌ Invalid Username or Password");
    }
}

/* SHOW SECTION */

function showSection(id){

    document.querySelectorAll(".section").forEach(function(section){

        section.classList.remove("active");

    });

    document.getElementById(id).classList.add("active");
}

/* DONOR REGISTRATION */

document.getElementById("donorForm").addEventListener("submit",function(e){

    e.preventDefault();

    let donor = {

        name:document.getElementById("name").value,

        gender:document.getElementById("gender").value,

        blood:document.getElementById("blood").value,

        city:document.getElementById("city").value
    };

    donors.push(donor);

    updateTable();

    alert("✅ Donor Registered Successfully");

    showSection("dashboard");

    document.getElementById("donorForm").reset();
});

/* UPDATE TABLE */

function updateTable(){

    let table = document.getElementById("donorTable");

    table.innerHTML = `

    <tr>
        <th>Name</th>
        <th>Gender</th>
        <th>Blood</th>
        <th>City</th>
    </tr>

    `;

    donors.forEach(function(donor){

        table.innerHTML += `

        <tr>
            <td>${donor.name}</td>
            <td>${donor.gender}</td>
            <td>${donor.blood}</td>
            <td>${donor.city}</td>
        </tr>

        `;
    });
}

/* ALARM */

function muteAlarm(){

    if(alarm.paused){

        alarm.play();

        document.getElementById("muteBtn").innerHTML = "🔇 Mute Alarm";
    }

    else{

        alarm.pause();

        document.getElementById("muteBtn").innerHTML = "🔊 Unmute Alarm";
    }
}