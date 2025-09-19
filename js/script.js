document.addEventListener("DOMContentLoaded", function() {

    const cars = document.querySelectorAll(".car");
    cars.forEach(car => {
        car.addEventListener("mouseenter", function() {
            this.style.transform = "scale(1.1)";
            this.style.transition = "transform 0.3s ease";
        });
        car.addEventListener("mouseleave", function() {
            this.style.transform = "scale(1)";
            this.style.transition = "transform 0.3s ease";
        });
    });

    const fadeIn = (element, duration) => {
        let start = null;
        function step(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            element.style.opacity = Math.min(progress / duration, 1);
            if (progress < duration) {
                window.requestAnimationFrame(step);
            }
        }
        window.requestAnimationFrame(step);
    };

    const form = document.getElementById("loginForm");
    form.addEventListener("submit", function(event) {
        event.preventDefault(); 
        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const PhoneNumber = document.getElementById("PhoneNumber").value;
        const password = document.getElementById("password").value;
        const ConfirmPassword = document.getElementById("ConfirmPassword").value;
        const terms = document.getElementById("terms").checked;
        if (username.trim() === '' || email.trim() === '' || PhoneNumber.trim() === '' || password.trim() === '' || ConfirmPassword.trim() === '' || !terms) {
            alert("Please Fill In All Fields And Agree To The Terms And Services.");
            return false;
        } else if(!checkNumber(PhoneNumber)){
            alert("Please Fill In Your Phone Number Correctly");
            return false;
        } else if (ConfirmPassword != password){
            alert("Please fill In Password And Confirm Password Correctly");
            return false;
        }
        alert("Form submitted successfully!");
        form.reset(); 
    });

    function checkNumber(PhoneNumber){
        for (let i = 0; i < PhoneNumber.length; i++){
            if (isNaN(PhoneNumber[i])){
                return false;
            }
        }
        return true;
    }
});
