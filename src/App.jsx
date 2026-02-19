import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const [submitData, setSubmitData] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  
  useEffect(() => {
    const savedItem = JSON.parse(localStorage.getItem("myFormData") || "[]");
    setSubmitData(savedItem);

    if (savedItem.length > 0) {
      reset(savedItem[savedItem.length - 1]);
    }
  }, [reset]);

  
  function submitbtn(data) {
    const previousData = JSON.parse(localStorage.getItem("myFormData") || "[]");
    const newData = [...previousData, data];
    localStorage.setItem("myFormData", JSON.stringify(newData));
    setSubmitData(newData);
    reset();
  }

  return (
    <div className="App">
      <h1>React Hook Form Example</h1>

      <form onSubmit={handleSubmit(submitbtn)}>
       
        <label>
          Name:
          <input
            type="text"
            placeholder="Enter your name"
            {...register("name", { required: "Name is required" })}
          />
        </label>
        <p className="error">{errors.name?.message}</p>

        <label>
          Email:
          <input
            type="email"
            placeholder="Enter your email"
            {...register("email", { required: "Email is required" })}
          />
        </label>
        <p className="error">{errors.email?.message}</p>

        
        <label>
          Password:
          <input
            type="password"
            placeholder="Enter password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 8, message: "Minimum 8 characters required" },
              pattern: {
                value: /^(?=.*[A-Za-z])(?=.*[@$!%*?&]).+$/,
                message: "Must contain one letter and one special character",
              },
            })}
          />
        </label>
        <p className="error">{errors.password?.message}</p>
        <div>
          <label>
            <input
              type="radio"
              value="male"
              {...register("gender", { required: "Gender is required" })}
            />
            Male
          </label>
          <label>
            <input type="radio" value="female" {...register("gender")} />
            Female
          </label>
          <p className="error">{errors.gender?.message}</p>
        </div>

        
        <div>
          <label>+
            <input
              type="checkbox"
              {...register("ischeck", { required: "You must accept terms" })}
            />
            I agree to terms
          </label>
          <p className="error">{errors.ischeck?.message}</p>
        </div>

        <button type="submit">Submit</button>
      </form>

      
      {submitData.length > 0 && (
        <div className="submitted-data">
          <h2>All Submitted Data</h2>
          {submitData.map((item, index) => (
            <div key={index} className="item">
              <h3>Submitted Data {index + 1}:</h3>
              <p>Name: {item.name}</p>
              <p>Email: {item.email}</p>
              <p>Password: {item.password}</p>
              <p>Gender: {item.gender}</p>
              <p>Agreed: {item.ischeck ? "Yes" : "No"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
