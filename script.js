 function displayData(event) {
            event.preventDefault();

            let firstName = document.getElementById(`fname`).value;
            console.log(firstName);

            let age = document.getElementById(`age`).value;
            console.log(age);

            let phone = document.getElementById(`phone`).value;
            console.log(phone);

            let gender = document.querySelector(`input[name=gender]:checked`).value;
            if (gender) {
                console.log("Selected gender : ", gender).value;
            } else {
                console.log("No Gender Selected");

            }

            document.getElementById(`output`).innerHTML = `
            <h2>
                sutent List
            </h2>
            <p>
                Name :${firstName}
            </p>
             <p>
                Age :${age}
            </p>
             <p>
                Phone No :${phone}
            </p>
             <p>
                Gender :${gender}
            </p>

            `;
        }

        function clearfile() {
            document.getElementById("firstName").value = " ";
            document.getElementById("age").value = " ";
            document.getElementById("phone").value = " ";



        }