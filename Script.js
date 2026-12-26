
let reports = JSON.parse(
    localStorage.getItem("campusReports")
) || [];

const form = document.getElementById("itemForm");
const reportList = document.getElementById("reportList");

function displayReports() {

    reportList.innerHTML = "";

    reports.forEach(function(item, index) {

        let card = document.createElement("div");
        card.className = "report-card";

        let heading = document.createElement("h3");
        heading.textContent = item.type + ": " + item.name;

        let location = document.createElement("p");
        location.textContent = "Location: " + item.location;

        let description = document.createElement("p");
        description.textContent = item.description;

        let button = document.createElement("button");
        button.textContent = "Delete Report";

        button.onclick = function() {
            reports.splice(index, 1);
            saveReports();
            displayReports();
        };

        card.appendChild(heading);
        card.appendChild(location);
        card.appendChild(description);
        card.appendChild(button);

        reportList.appendChild(card);
    });
}

function saveReports() {
    localStorage.setItem(
        "campusReports",
        JSON.stringify(reports)
    );
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let newReport = {
        type: document.getElementById("itemType").value,
        name: document.getElementById("itemName").value,
        location: document.getElementById("itemLocation").value,
        description: document.getElementById("itemDescription").value
    };

    reports.push(newReport);

    saveReports();
    displayReports();

    form.reset();

    alert("Report submitted successfully!");
});

displayReports();

// COMPLAINT BOX

let complaints = JSON.parse(
    localStorage.getItem("campusComplaints")
) || [];

const complaintForm =
    document.getElementById("complaintForm");

const complaintList =
    document.getElementById("complaintList");

function displayComplaints() {

    complaintList.innerHTML = "";

    complaints.forEach(function(item, index) {

        let card = document.createElement("div");
        card.className = "complaint-card";

        let heading = document.createElement("h3");
        heading.textContent = item.category;

        let name = document.createElement("p");
        name.textContent = "Student: " + item.name;

        let message = document.createElement("p");
        message.textContent = "Complaint: " + item.message;

        let button = document.createElement("button");
        button.textContent = "Delete Complaint";

        button.onclick = function() {
            complaints.splice(index, 1);
            saveComplaints();
            displayComplaints();
        };

        card.appendChild(heading);
        card.appendChild(name);
        card.appendChild(message);
        card.appendChild(button);

        complaintList.appendChild(card);
    });
}

function saveComplaints() {

    localStorage.setItem(
        "campusComplaints",
        JSON.stringify(complaints)
    );
}

complaintForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let newComplaint = {

        name: document.getElementById("studentName").value,

        category: document.getElementById("complaintCategory").value,

        message: document.getElementById("complaintMessage").value
    };

    complaints.push(newComplaint);

    saveComplaints();
    displayComplaints();

    complaintForm.reset();

    alert("Complaint submitted successfully!");
});

displayComplaints();

// NOTES SHARING FEATURE

let sharedNotes = JSON.parse(
    localStorage.getItem("campusNotes")
) || [];

const notesForm = document.getElementById("notesForm");
const notesList = document.getElementById("notesList");

function displayNotes() {

    notesList.innerHTML = "";

    sharedNotes.forEach(function(note, index) {

        let card = document.createElement("div");
        card.className = "note-card";

        let heading = document.createElement("h3");
        heading.textContent = "📘 " + note.subject;

        let semester = document.createElement("p");
        semester.textContent = "Semester: " + note.semester;

        let uploader = document.createElement("p");
        uploader.textContent = "Uploaded by: " + note.uploader;

        let download = document.createElement("a");
        download.href = note.file;
        download.download = note.fileName;
        download.textContent = "Download PDF";

        let button = document.createElement("button");
        button.textContent = "Delete Notes";

        button.onclick = function() {

            sharedNotes.splice(index, 1);

            saveNotes();
            displayNotes();
        };

        card.appendChild(heading);
        card.appendChild(semester);
        card.appendChild(uploader);
        card.appendChild(download);
        card.appendChild(button);

        notesList.appendChild(card);
    });
}

function saveNotes() {

    localStorage.setItem(
        "campusNotes",
        JSON.stringify(sharedNotes)
    );
}

notesForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fileInput = document.getElementById("notesFile");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a PDF file.");
        return;
    }

    if (file.type !== "application/pdf") {
        alert("Please select a PDF file only.");
        return;
    }

    if (file.size > 1024 * 1024) {
        alert("Please select a PDF smaller than 1 MB.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {

        let newNote = {

            subject: document.getElementById("subjectName").value,

            semester: document.getElementById("semester").value,

            uploader: document.getElementById("uploaderName").value,

            fileName: file.name,

            file: reader.result
        };

        sharedNotes.push(newNote);

        try {
            saveNotes();
            displayNotes();
            notesForm.reset();

            alert("Notes uploaded successfully!");

        } catch (error) {
            sharedNotes.pop();

            alert("Storage is full. Please use a smaller PDF.");
        }
    };

    reader.readAsDataURL(file);
});

displayNotes();

// PEER HELP FEATURE

let peerQuestions = JSON.parse(
    localStorage.getItem("campusPeerQuestions")
) || [];

const peerForm = document.getElementById("peerForm");
const peerList = document.getElementById("peerList");

function displayPeerQuestions() {
    peerList.innerHTML = "";

    peerQuestions.forEach((question, index) => {
        const card = document.createElement("div");
        card.className = "peer-question-card";

        const heading = document.createElement("h3");
        heading.textContent = question.subject;

        const name = document.createElement("p");
        name.textContent = "Posted by: " + question.name;

        const message = document.createElement("p");
        message.textContent = question.question;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function () {
            peerQuestions.splice(index, 1);
            savePeerQuestions();
            displayPeerQuestions();
        });

        card.appendChild(heading);
        card.appendChild(name);
        card.appendChild(message);
        card.appendChild(deleteButton);

        peerList.appendChild(card);
    });
}

function savePeerQuestions() {
    localStorage.setItem(
        "campusPeerQuestions",
        JSON.stringify(peerQuestions)
    );
}

if (peerForm && peerList) {
    peerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const question = {
            name: document.getElementById("peerName").value.trim(),
            subject: document.getElementById("peerSubject").value.trim(),
            question: document.getElementById("peerQuestion").value.trim()
        };

        peerQuestions.push(question);
        savePeerQuestions();
        displayPeerQuestions();

        peerForm.reset();
        alert("Question posted successfully!");
    });

    displayPeerQuestions();
}
