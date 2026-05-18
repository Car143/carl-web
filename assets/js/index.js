const token = localStorage.getItem('token');
if(token){
    window.location.href = "./views/home.php"
}

// API BASE URL
const API_URL = 'http://localhost:3001';

const form = document.getElementById('form');

form.addEventListener('submit', async(e)=>{
    e.preventDefault()

    const uname = document.getElementById('uname').value;
    const pass = document.getElementById('pass').value;

    try{

        const res = await axios.post(`${API_URL}/auth`,{
            "username" : uname,
            "password" : pass
        },{
            headers: {
                "Content-Type": "application/json"
            }
        })

        // console.log(res.status);
        if(res.status === 200 && res.data.token){
                localStorage.setItem("token", res.data.token);
                window.location.href = "./views/home.php"
        } else {
            alert('Login failed: Invalid credentials');
        }


    }catch(err){
        console.log(err)
    }
})