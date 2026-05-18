const token = localStorage.getItem('token');
if(!token){
    window.location.href = "../index.php"
}

// API BASE URL - Configure here once
const API_URL = 'http://localhost:3001';

// CUSTOM NOTIFICATION SYSTEM
function showNotification(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // You can add a custom toast/notification UI here if needed
}

function showConfirm(message) {
    return new Promise((resolve) => {
        const deleteConfirmModal = document.getElementById('deleteConfirmModal');
        const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
        const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
        
        if(!deleteConfirmModal) {
            // Fallback to browser confirm if modal not found
            resolve(confirm(message));
            return;
        }
        
        deleteConfirmModal.style.display = 'block';
        
        const handleConfirm = () => {
            deleteConfirmModal.style.display = 'none';
            confirmDeleteBtn.removeEventListener('click', handleConfirm);
            cancelDeleteBtn.removeEventListener('click', handleCancel);
            resolve(true);
        };
        
        const handleCancel = () => {
            deleteConfirmModal.style.display = 'none';
            confirmDeleteBtn.removeEventListener('click', handleConfirm);
            cancelDeleteBtn.removeEventListener('click', handleCancel);
            resolve(false);
        };
        
        confirmDeleteBtn.addEventListener('click', handleConfirm);
        cancelDeleteBtn.addEventListener('click', handleCancel);
        
        // Close when clicking outside the modal
        window.addEventListener('click', (e) => {
            if(e.target === deleteConfirmModal) {
                handleCancel();
            }
        });
    });
}

// MODAL ELEMENTS
try {
    const updateModal = document.getElementById('updateModal');
    const closeBtn = document.querySelector('.close');
    const cancelBtn = document.getElementById('cancelBtn');

    // CLOSE MODAL
    if(closeBtn) {
        closeBtn.addEventListener('click', () => {
            updateModal.style.display = 'none';
        });
    }

    if(cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            updateModal.style.display = 'none';
        });
    }

    // CLOSE MODAL WHEN CLICKING OUTSIDE
    if(updateModal) {
        window.addEventListener('click', (e) => {
            if(e.target === updateModal){
                updateModal.style.display = 'none';
            }
        });
    }
} catch(err) {
    console.error('Error setting up modal listeners:', err);
}

// CREATE BOOKING
try {
    const formBooking = document.getElementById('formBooking');
    if(formBooking) {
        formBooking.addEventListener('submit', async(e)=>{
            e.preventDefault();

            const formData = new FormData(formBooking);
            const data = Object.fromEntries(formData.entries())

            try{

                const res = await axios.post(`${API_URL}/booking`,{
            "firstname" : data.fname,
            "lastname" : data.lname,
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : {
                "checkin" : data.ci,
                "checkout" : data.co
            },
            "additionalneeds" : data.an
        },{
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })

        if(res.status === 200 || res.status === 201){
            console.log('Booking created:', res.data)
            // Fetch the newly created booking to display it with proper structure
            if(res.data && res.data.bookingid){
                const bookingID = res.data.bookingid;
                document.getElementById('bookingID').value = bookingID;
                const bookingData = await getData(bookingID);
                console.log('Booking data retrieved:', bookingData);
                if(bookingData){
                    // Ensure bookingid is set on the data object
                    if(!bookingData.bookingid) bookingData.bookingid = bookingID;
                    displayTableData(bookingData);
                }
            }
            formBooking.reset();
        }

    }catch(err){
        const errorMsg = err.response?.data?.reason || err.response?.statusText || err.message;
        console.error('Error creating booking:', errorMsg);
        showNotification(`Failed to create booking: ${errorMsg}`, 'error');
    }
        });
    }
} catch(err) {
    console.error('Error setting up form booking:', err);
}

// GET BOOKING DATA
async function getData(id){
    try{

        const res = await axios.get(`${API_URL}/booking/${id}`,{
            headers: {
                "Accept": "application/json"
            }
        });

        if(res.status === 200){
            return res.data;
        }

    }catch(err){
        console.error('Error fetching booking:', err.response?.data || err.message);
    }
} 

// DELETE BOOKING
async function deleteBooking(id){
    const confirmed = await showConfirm('Are you sure you want to delete this booking?');
    if(!confirmed) {
        return;
    }
    
    try{
        console.log('Delete attempt - ID:', id, 'Type:', typeof id);
        const basicAuth = 'Basic ' + btoa('admin:password123');
        console.log('Authorization header:', basicAuth);
        console.log('Full URL:', `${API_URL}/booking/${id}`);
        const res = await axios.delete(`${API_URL}/booking/${id}`,{
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": basicAuth
            }
        });

        if(res.status === 200 || res.status === 201){
            document.getElementById('tbody').innerHTML = '';
            document.getElementById('bookingID').value = '';
            showNotification('✓ Booking deleted successfully!', 'success');
            console.log('✓ Booking deleted successfully!');
        }

    }catch(err){
        const errorMsg = err.response?.data?.reason || err.response?.statusText || err.message || 'Unknown error';
        console.error('✗ Error deleting booking:', errorMsg);
        console.error('Full error:', err);
        showNotification(`Delete failed: ${errorMsg}`, 'error');
    }
}

// UPDATE BOOKING
async function updateBooking(id, data){
    try{
        console.log('Update attempt - ID:', id, 'Type:', typeof id);
        const basicAuth = 'Basic ' + btoa('admin:password123');
        console.log('Authorization header:', basicAuth);
        console.log('Full URL:', `${API_URL}/booking/${id}`);
        const res = await axios.put(`${API_URL}/booking/${id}`,{
            "firstname" : data.fname,
            "lastname" : data.lname,
            "totalprice" : 111,
            "depositpaid" : true,
            "bookingdates" : {
                "checkin" : data.ci,
                "checkout" : data.co
            },
            "additionalneeds" : data.an
        },{
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": basicAuth
            }
        });

        if(res.status === 200){
            updateModal.style.display = 'none';
            const bookingID = Number(document.getElementById('bookingID').value);
            const updatedData = await getData(bookingID);
            displayTableData(updatedData);
            console.log('✓ Booking updated successfully!');
            return true;
        }

    }catch(err){
        const errorMsg = err.response?.data?.reason || err.response?.statusText || err.message || 'Unknown error';
        console.error('✗ Error updating booking:', errorMsg);
        return false;
    }
}

// DISPLAY TABLE DATA
function displayTableData(data){
    const tbody = document.getElementById('tbody');
    tbody.innerHTML = "";
    
    // Get the booking ID from the input field (which was set during search/create)
    const bookingIDInput = document.getElementById('bookingID').value;
    console.log('displayTableData - bookingIDInput value:', bookingIDInput);
    console.log('displayTableData - data.bookingid:', data.bookingid);
    
    const bookingID = bookingIDInput || data.bookingid;
    console.log('displayTableData - final bookingID to use:', bookingID);
    
    const row = document.createElement('tr')
    
    const td = `
        <td>${bookingID}</td>
        <td>${data.firstname}</td>
        <td>${data.lastname}</td>
        <td>${data.bookingdates.checkin}</td>
        <td>${data.bookingdates.checkout}</td>
        <td>${data.totalprice}</td>
        <td>
            <button class="btn-update" onclick="openUpdateModal('${bookingID}', '${data.firstname}', '${data.lastname}', '${data.bookingdates.checkin}', '${data.bookingdates.checkout}', '${data.additionalneeds}')">Update</button>
            <button class="btn-delete" onclick="deleteBooking('${bookingID}')">Delete</button>
        </td>
    `;
    
    row.innerHTML = td;
    tbody.appendChild(row)
}

// SET UP UPDATE FORM LISTENER ONCE
try {
    const updateForm = document.getElementById('updateForm');
    if(updateForm) {
        updateForm.addEventListener('submit', async(e)=>{
            e.preventDefault();

            const id = document.getElementById('updateBookingID').value;
            const formData = {
                fname: document.getElementById('updateFname').value,
                lname: document.getElementById('updateLname').value,
                ci: document.getElementById('updateCi').value,
                co: document.getElementById('updateCo').value,
                an: document.getElementById('updateAn').value
            };

            const success = await updateBooking(id, formData);
            if(success){
                updateForm.reset();
            }
        });
    }
} catch(err) {
    console.error('Error setting up update form:', err);
}

// OPEN UPDATE MODAL
function openUpdateModal(id, fname, lname, ci, co, an){
    document.getElementById('updateBookingID').value = id;
    document.getElementById('updateFname').value = fname;
    document.getElementById('updateLname').value = lname;
    document.getElementById('updateCi').value = ci;
    document.getElementById('updateCo').value = co;
    document.getElementById('updateAn').value = an;
    const updateModal = document.getElementById('updateModal');
    updateModal.style.display = 'block';
}

// DISPLAY DATA ON SEARCH
try {
    const displayData = document.getElementById('displayData');
    if(displayData) {
        displayData.addEventListener('submit', async(e)=>{
            e.preventDefault();

            const bookingID = Number(document.getElementById('bookingID').value);

            const data = await getData(bookingID);

            if(data){
                // Ensure bookingid is set on the data object
                if(!data.bookingid) data.bookingid = bookingID;
                displayTableData(data);
            }
        });
    }
} catch(err) {
    console.error('Error setting up display data:', err);
}

// LOGOUT FUNCTIONALITY
try {
    const logout = document.getElementById('logout');
    if(logout) {
        logout.addEventListener('click', function(e){
            e.preventDefault();
            localStorage.removeItem('token');
            window.location.href = "../index.php";
        });
    }
} catch(err) {
    console.error('Error setting up logout button:', err);
}
 