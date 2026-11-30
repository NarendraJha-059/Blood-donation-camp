// Get saved donor records from this browser.
        let donors = JSON.parse(localStorage.getItem("donors")) || [];

        // Run these functions when the page opens.
        displayDonors();

        // Get the form and listen for its submit event.
        const donorForm = document.getElementById("donorForm");

        donorForm.addEventListener("submit", function(event) {
            // Stop the page from refreshing after form submission.
            event.preventDefault();

            // Read the values entered in the form.
            const donor = {
                name: document.getElementById("name").value,
                blood: document.getElementById("blood").value,
                camp: document.getElementById("camp").value,
                slot: document.getElementById("slot").value,
                attended: false
            };

            // Add the new donor to the array.
            donors.push(donor);

            // Save the array in the browser.
            localStorage.setItem("donors", JSON.stringify(donors));

            // Show a confirmation message.
            document.getElementById("message").textContent =
                "Registration submitted successfully!";

            // Clear the form and refresh the records on screen.
            donorForm.reset();
            displayDonors();
        });

        // Show donor records and update dashboard numbers.
        function displayDonors() {
            const donorList = document.getElementById("donorList");
            donorList.innerHTML = "";

            if (donors.length === 0) {
                donorList.innerHTML =
                    '<tr><td colspan="5">No registrations yet.</td></tr>';
            }

            donors.forEach(function(donor, index) {
                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${donor.name}</td>
                    <td>${donor.blood}</td>
                    <td>${donor.camp}</td>
                    <td>${donor.slot}</td>
                    <td>
                        <button class="small-button" onclick="markAttendance(${index})">
                            ${donor.attended ? "Present ✓" : "Mark Present"}
                        </button>
                    </td>
                `;

                donorList.appendChild(row);
            });

            document.getElementById("totalDonors").textContent = donors.length;
            document.getElementById("totalAppointments").textContent = donors.length;

            const attendedCount = donors.filter(function(donor) {
                return donor.attended === true;
            }).length;

            document.getElementById("totalAttended").textContent = attendedCount;
        }

        // Mark a registered donor as present.
        function markAttendance(index) {
            donors[index].attended = true;

            // Save the updated attendance record.
            localStorage.setItem("donors", JSON.stringify(donors));

            // Refresh the table and dashboard.
            displayDonors();
        }
