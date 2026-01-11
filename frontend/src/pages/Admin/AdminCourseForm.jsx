import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axiosInstance";

export default function AdminCourseForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({});

  useEffect(() => {
    if (id) api.get(`/courses/${id}`).then(res => setForm(res.data));
  }, [id]);

  const submit = async () => {
    id
      ? await api.put(`/courses/${id}`, form)
      : await api.post("/courses", form);

    navigate("/admin/courses");
  };

  return (
    <>
      <h2>{id ? "Edit" : "Create"} Course</h2>
      <input placeholder="Title" value={form.title || ""} onChange={e => setForm({ ...form, title: e.target.value })} />
      <input placeholder="Description" value={form.description || ""} onChange={e => setForm({ ...form, description: e.target.value })} />
      <input placeholder="Price" value={form.price || ""} onChange={e => setForm({ ...form, price: e.target.value })} />
      <button onClick={submit}>Save</button>
    </>
  );
}
