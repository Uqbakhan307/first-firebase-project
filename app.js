
  
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
  import { getAuth , 
  createUserWithEmailAndPassword, signInWithEmailAndPassword} from 
  "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-analytics.js";
 
  const firebaseConfig = {
    apiKey: "AIzaSyALg0HMd1b2tb9ij4Bp4VNIxtRuJBYcqqU",
    authDomain: "auth-app-66538.firebaseapp.com",
    projectId: "auth-app-66538",
    storageBucket: "auth-app-66538.firebasestorage.app",
    messagingSenderId: "992037064540",
    appId: "1:992037064540:web:ec590f68fbdec3c7ecbb99",
    measurementId: "G-GN15HFEDXW"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
const auth = getAuth(app);

document.getElementById('signUp')?.addEventListener("click", ()=>{
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  createUserWithEmailAndPassword(auth, email, password)
  // ager upper ka code chal jayw tu .then chlta hai
  .then(() => { 
    alert("Signup successfully");
      window.location.herf = "welcome.html";
  })
  .catch((err)=>{
    document.getElementById('message').innerText = err.message
  });
  });
  document.getElementById('logIn').addEventListener('click' , ()=>{
      const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("login successfully"); 
    })
     
 .catch((err)=>{
    document.getElementById('message').innerText = err.message
  });
  });