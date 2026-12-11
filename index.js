const firebaseApp = firebase.initializeApp({
        apiKey: "AIzaSyBEeoGB5LPjJMlnCcy8kWzv9yQDzCeEXJY",
        authDomain: "safe-d28ab.firebaseapp.com",
        projectId: "safe-d28ab",
        storageBucket: "safe-d28ab.appspot.com",
        messagingSenderId: "1003949129805",
        appId: "1:1003949129805:web:114434ca16076051599c04",
        measurementId: "G-67700NB5YY"
    
});
const db = firebaseApp.firestore();
const auth = firebaseApp.auth();

// Sign up function
// const signUp = () => {
//     const email = document.getElementById("email").value;
//     const password = document.getElementById("password").value;
//     console.log(email, password)
//     // firebase code
//     firebase.auth().createUserWithEmailAndPassword(email, password)
//         .then((result) => {
//             // Signed in 
//                 window.location.replace("signin.html");
//                 console.log(result)
            
//             // ...
//         })
//         .catch((error) => {
//             console.log(error.code);
//             console.log(error.message)
//             // ..
//         });
// }
// function showLoader() {
//   document.querySelector('.loader-container').style.display = 'block';
// }

// // Example function to hide the loader
// function hideLoader() {
//   document.querySelector('.loader-container').style.display = 'none';
// }
// Sign In function
const signIn = () => {
  // showLoader();
  document.getElementById("loader").style.display = "block";

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    // firebase code
    firebase.auth().signInWithEmailAndPassword(email, password)
        .then((result) => {
            // Signed in 
             if(email=="silicon_manage_2026@symbiosistech.in"){

          alert('Successfully Logged In');
          // hideLoader();
            document.getElementById("loader").style.display = "none";

                window.location.replace("home.html");
                // console.log(result)
            
             }
            // window.location.replace("home.html");
            // console.log(result)
        })
        .catch((error) => {
            console.log(error.code);
            console.log(error.message)
            alert("Access denied. Valid username and password is required."); 
              document.getElementById("loader").style.display = "none";

              });
}
const signInmanagement = () => {
  showLoader();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    // firebase code
    firebase.auth().signInWithEmailAndPassword(email, password)
        .then((result) => {
            // Signed in
            if(email=="silicon_manage_2026@symbiosistech.in"){

          
          alert('Successfully Logged In');
          hideLoader();
                window.location.replace("home.html");
                // console.log(result)
            
              } 
            // window.location.replace("home.html");
            // console.log(result)
        })
        .catch((error) => {
            console.log(error.code);
            console.log(error.message)
            alert("Access denied. Valid username and password is required."); 
            hideLoader();
              });
}
// sIGN OUT FOR RECRUITMENT


const signInca = () => {
  // showLoader();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    // firebase code
    firebase.auth().signInWithEmailAndPassword(email, password)
        .then((result) => {
            // Signed in
            if(email=="silicon_manage_2026@symbiosistech.in"){

          
          alert('Successfully Logged In');
          // hideLoader();
                window.location.replace("home.html");
                // console.log(result)
            
              } 
            // window.location.replace("home.html");
            // console.log(result)
        })
        .catch((error) => {
            // console.log(error.code);
            // console.log(error.message)
            // alert("Access denied. Valid username and password is required."); 
            // hideLoader();
              });
}

//sign in for authorise
const signInHR = () => {
  showLoader();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    // firebase code
    firebase.auth().signInWithEmailAndPassword(email, password)
        .then((result) => {
            // Signed in
            if(email=="silicon_manage_2026@symbiosistech.in"){

          
          alert('Successfully Logged In');
          hideLoader();
                window.location.replace("auth.html");
                // console.log(result)
            
              } 
            // window.location.replace("home.html");
            // console.log(result)
        })
        .catch((error) => {
            console.log(error.code);
            console.log(error.message)
            alert("Access denied. Valid username and password is required."); 
            hideLoader();
              });
}



const asignIn = () => {
  showLoader();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  // firebase code
  firebase.auth().signInWithEmailAndPassword(email, password)
      .then((result) => {
          // Signed in 
          // document.write("You are Signed In")
              window.location.replace("home0.html");
              hideLoader();
              // console.log(result)
         
          // window.location.replace("home.html");
          // console.log(result)
      })
      .catch((error) => {
          console.log(error.code);
          console.log(error.message)
          alert("Access denied. Valid username and password is required."); 
          hideLoader();
            });
}




const signOut = () => {
//   showLoader();
    firebase.auth().signOut().then(() => {
        // Sign-out successful.
        alert("Log out successfull Log in again to use");
        window.location.replace("index.html");  
            // hideLoader();


      }).catch((error) => {
        // An error happened.
        alert("Log out failed")
        // hideLoader();
      });
}

const signOutca = () => {
  //   showLoader();
      firebase.auth().signOut().then(() => {
          // Sign-out successful.
          alert("Log out successfull Log in again to use");
          window.location.replace("index.html");  
              // hideLoader();
  
  
        }).catch((error) => {
          // An error happened.
          alert("Log out failed")
          // hideLoader();
        });
  }
  
  const signOutapp = () => {
    //   showLoader();
        firebase.auth().signOut().then(() => {
            // Sign-out successful.
            alert("Log out successfull Log in again to use");
            window.location.replace("index_app.html");  
                // hideLoader();
    
    
          }).catch((error) => {
            // An error happened.
            alert("Log out failed")
            // hideLoader();
          });
    }
    