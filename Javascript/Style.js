// ========================
// Select elements
// ========================
let regForm = document.querySelector(".register-form");
let allInput = regForm.querySelectorAll("input");
let buttons = regForm.querySelectorAll("button"); // [0]=Update, [1]=Submit
let updateBtn = buttons[0];
let submitBtn = buttons[1];
let closeBtn = document.querySelector(".btn-close");
let searchEl = document.querySelector(".search");
let delAllBtn = document.querySelector(".delete-all-btn");

let regList = document.querySelector(".regList");
let addBtn = document.querySelector(".add-btn");

let allRegData = [];
let url = "";

// ========================
// Form Submit - Add New User
// ========================
regForm.onsubmit = (e) => {
    e.preventDefault();

    let checkEmail = allRegData.find((data) => data.email === allInput[1].value);
    if (!checkEmail) {
        allRegData.push({
            name: allInput[0].value,
            email: allInput[1].value,
            mobile: allInput[2].value,
            dob: allInput[3].value,
            profile: url || "profile.jpg",
        });

        swal("Data Inserted", "Successfully", "success");
        closeBtn.click();
        regForm.reset();
        url = "";
        getRegData();
    } else {
        swal("Email already exists", "Failed", "warning");
    }
};

// ========================
// Display Data in Table
// ========================
const getRegData = () => {
    regList.innerHTML = "";
    allRegData.forEach((data, index) => {
        regList.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td><img src="${data.profile}" width="40" alt=""></td>
                <td>${data.name}</td>
                <td>${data.email}</td>
                <td>${data.mobile}</td>
                <td>${data.dob}</td>
                <td>
                    <button data='${JSON.stringify(data)}' index="${index}" class="edit-btn p-1 px-1 btn btn-primary">
                         <i class="fa fa-edit"></i>
                    </button>
                    <button index="${index}" class="del-btn btn btn-danger p-1 px-1">
                        <i class="fa fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    attachActions();
};

// ========================
// Attach Edit + Delete Actions
// ========================
const attachActions = () => {
    // Delete
    let allDelBtn = regList.querySelectorAll(".del-btn");
    allDelBtn.forEach(btn => {
        btn.onclick = async () => {
            let confirmDelete = await swal({
                title: "Are you sure?",
                text: "Once deleted, you cannot recover this file!",
                icon: "warning",
                buttons: true,
                dangerMode: true,
            });
            if (confirmDelete) {
                let index = btn.getAttribute("index");
                allRegData.splice(index, 1);
                getRegData();
                swal("Deleted!", "The user has been deleted.", "success");
            }
        };
    });

    // Edit
    let allEditBtn = regList.querySelectorAll(".edit-btn");
    allEditBtn.forEach(btn => {
        btn.onclick = () => {
            let index = btn.getAttribute("index");
            let dataStr = btn.getAttribute("data");
            let finalData = dataStr.replace(/'/g, '"');
            let data = JSON.parse(finalData);

            addBtn.click(); // Open modal
            allInput[0].value = data.name;
            allInput[1].value = data.email;
            allInput[2].value = data.mobile;
            allInput[3].value = data.dob;
            url = data.profile; // Keep profile

            // Enable Update, disable Submit
            updateBtn.disabled = false;
            submitBtn.disabled = true;

            // Update function
            updateBtn.onclick = () => {
                allRegData[index] = {
                    name: allInput[0].value,
                    email: allInput[1].value,
                    mobile: allInput[2].value,
                    dob: allInput[3].value,
                    profile: url || data.profile,
                };
                swal(" Data Updated!", "User data has been updated.", "success");
                closeBtn.click();
                regForm.reset();
                url = "";
                getRegData();
                updateBtn.disabled = true;
                submitBtn.disabled = false;
            };
        };
    });
};

// ========================
// Profile Upload
// ========================
allInput[4].addEventListener("change", () => {
    if (allInput[4].files.length === 0) return;
    let reader = new FileReader();
    reader.readAsDataURL(allInput[4].files[0]);
    reader.onload = (e) => {
        url = e.target.result;
        console.log("Profile URL:", url);
    };
});

// search data
const search = () => {
    let value = searchEl.value.toLowerCase();
    let tr = regList.querySelectorAll("tr");

    for (let i = 0; i < tr.length; i++) {
        let allTd = tr[i].querySelectorAll("td");
        let name = allTd[2].innerText.toLowerCase();
        let email = allTd[3].innerText.toLowerCase();
        let mobile = allTd[4].innerText.toLowerCase();

        if (name.includes(value) || email.includes(value) || mobile.includes(value)) {
            tr[i].style.display = "";
        } else {
            tr[i].style.display = "none";
        }
    }
};

// Bind to input
searchEl.oninput = () => search();

getRegData();