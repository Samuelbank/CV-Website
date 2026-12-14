const bootText = "SYSTEM INITIALIZING...";
const authText = "AUTHORISING USER...";
const completeText = "AUTHORISATION COMPLETE :)>";

const nameText = "Samuel Bankole";
const roleText = "Student";

const lines = [

    {
        text:"A:// About Me",
        page:"About me.html"
    },

    {
        text:"E:// Experience",
        page:"Experience.html"
    },

    {
        text:"P:// Projects",
        page:"projects.html"
    },

    {
        text:"S:// Skills",
        page:"Skills.html"
    },

    {
        text:"C:// Contact",
        page:"contacts.html"
    }

];

const output =
document.getElementById("terminal-output");

function typeBoot(){

    let i = 0;

    const boot =
    document.getElementById("bootText");

    function type(){

        if(i < bootText.length){

            boot.textContent +=
            bootText.charAt(i);

            i++;

            setTimeout(type,100);

        }
        else{

            setTimeout(typeAuth,500);

        }
    }

    type();
}

function typeAuth(){

    let i = 0;

    const auth =
    document.getElementById("authText");

    function type(){

        if(i < authText.length){

            auth.textContent +=
            authText.charAt(i);

            i++;

            setTimeout(type,80);

        }
        else{

            setTimeout(() => {

                auth.textContent =
                completeText;

                auth.classList.add("complete");

                setTimeout(typeName,700);

            },2000);

        }
    }

    type();
}

function typeName(){

    let i = 0;

    const name =
    document.getElementById("name");

    function type(){

        if(i < nameText.length){

            name.textContent +=
            nameText.charAt(i);

            i++;

            setTimeout(type,120);

        }
        else{

            setTimeout(typeRole,300);

        }
    }

    type();
}

function typeRole(){

    let i = 0;

    const role =
    document.getElementById("role");

    function type(){

        if(i < roleText.length){

            role.textContent +=
            roleText.charAt(i);

            i++;

            setTimeout(type,50);

        }
        else{

            setTimeout(typeLines,500);

        }
    }

    type();
}

function typeLines(){

    let index = 0;

    function addLine(){

        if(index < lines.length){

            const p =
            document.createElement("p");

            p.classList.add("line");

            p.textContent =
            lines[index].text;

            const currentPage =
            lines[index].page;

            p.addEventListener("click", () => {

                window.location.href =
                currentPage;

            });

            output.appendChild(p);

            index++;

            setTimeout(addLine,500);

        }

    }

    addLine();

}

document
.getElementById("driveInput")
.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        const command =
        this.value.toUpperCase();

        const pages = {

            A : "About me.html",
            E : "Experience.html",
            P : "projects.html",
            S : "Skills.html",
            C : "contacts.html"

        };

        if(pages[command]){

            window.location.href =
            pages[command];

        }
        else{

            alert(
            "Unknown command. Use A, E, P, S or C");

        }

    }

});

typeBoot();