import { useForm } from "react-hook-form";
import "./addschool.css";

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("address", data.address);
      formData.append("city", data.city);
      formData.append("state", data.state);
      formData.append("contact", data.contact);
      formData.append("email", data.email);
      formData.append("image", data.image[0]);

      const res = await fetch("http://localhost:5000/api/schools", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.error);

      alert("✅ School added successfully");
      reset();
    } catch (err) {
      alert("❌ " + err.message);
    }
  };

  return (
    <div className="page">
      <div className="form-card">
        <h2>Add School</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-grid">
            <input {...register("name", { required: true })} placeholder="School Name" />
            <input {...register("city", { required: true })} placeholder="City" />
            <input {...register("state", { required: true })} placeholder="State" />
            <input {...register("contact", { required: true })} placeholder="Contact Number" />
            <input
              {...register("email", {
                required: true,
                pattern: /^\S+@\S+$/i,
              })}
              placeholder="Email"
            />
            <textarea {...register("address", { required: true })} placeholder="Address" />
            <input type="file" {...register("image", { required: true })} />
          </div>

          <button className="submit-btn">Add School</button>
        </form>
      </div>
    </div>
  );
}
