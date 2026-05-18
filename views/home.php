<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking System</title>
    <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>
    <div class="home-container">
        <div class="header">
            <h1>Booking Management</h1>
            <button id="logout">Logout</button>
        </div>

        <div class="content">
            <!-- FORM SECTION -->
            <div class="form-section">
                <h2>Create Booking</h2>
                <form id="formBooking">
                    <div class="form-group">
                        <label>First Name</label>
                        <input type="text" id="fname" name="fname" placeholder="Name" required>
                    </div>
                    <div class="form-group">
                        <label>Last Name</label>
                        <input type="text" id="lname" name="lname" placeholder="Surname" required>
                    </div>
                    <div class="form-group">
                        <label>Check-in Date</label>
                        <input type="date" id="ci" name="ci" required>
                    </div>
                    <div class="form-group">
                        <label>Check-out Date</label>
                        <input type="date" id="co" name="co" required>
                    </div>
                    <div class="form-group">
                        <label>Additional Needs</label>
                        <textarea id="an" name="an" placeholder="Any special requests?" rows="3"></textarea>
                    </div>
                    <input type="submit" value="Create Booking">
                </form>

                <hr style="margin: 30px 0; border: 1px solid #e0e0e0;">

                <h2>Search Booking</h2>
                <form id="displayData">
                    <div class="form-group">
                        <label>Booking ID</label>
                        <input type="number" id="bookingID" placeholder="Enter booking ID" required>
                    </div>
                    <input type="submit" value="Search">
                </form>
            </div>

            <!-- TABLE SECTION -->
            <div class="table-section">
                <h2>Bookings</h2>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Check-in</th>
                            <th>Check-out</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="tbody">
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- DELETE CONFIRMATION MODAL -->
    <div id="deleteConfirmModal" class="modal">
        <div class="modal-content" style="max-width: 400px;">
            <div class="modal-header">
                <h2>Delete Booking</h2>
            </div>
            <p style="padding: 20px; text-align: center; font-size: 16px;">Are you sure you want to delete this booking?</p>
            <div class="modal-buttons" style="display: flex; gap: 10px; justify-content: center; padding: 20px;">
                <button type="button" class="btn-submit" id="confirmDeleteBtn" style="background-color: #dc3545;">Delete</button>
                <button type="button" class="btn-cancel" id="cancelDeleteBtn">Cancel</button>
            </div>
        </div>
    </div>

    <!-- UPDATE MODAL -->
    <div id="updateModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Update Booking</h2>
                <span class="close">&times;</span>
            </div>
            <form id="updateForm">
                <input type="hidden" id="updateBookingID">
                <div class="form-group">
                    <label>First Name</label>
                    <input type="text" id="updateFname" required>
                </div>
                <div class="form-group">
                    <label>Last Name</label>
                    <input type="text" id="updateLname" required>
                </div>
                <div class="form-group">
                    <label>Check-in Date</label>
                    <input type="date" id="updateCi" required>
                </div>
                <div class="form-group">
                    <label>Check-out Date</label>
                    <input type="date" id="updateCo" required>
                </div>
                <div class="form-group">
                    <label>Additional Needs</label>
                    <textarea id="updateAn" rows="3"></textarea>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="btn-submit">Update</button>
                    <button type="button" class="btn-cancel" id="cancelBtn">Cancel</button>
                </div>
            </form>
        </div>
    </div>

</body>
    <script src="../assets/js/axios.min.js"></script>
    <script src="../assets/js/home.js"></script>
</html>