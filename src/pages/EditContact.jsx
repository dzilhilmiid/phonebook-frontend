import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import '/src/styles/edit.css'

function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    getContact();
  }, [id]);

  const getContact = async () => {
    try {
      const response = await api.get(
        `/phonebooks/${id}`
      );

      setName(response.data.name);
      setPhone(response.data.phone);

    } catch (error) {
      console.log(error);
      alert("Gagal mengambil data contact");
    }
  };

  const updateContact = async () => {
    if (!name || !phone) {
      alert("Name dan Phone wajib diisi");
      return;
    }

    try {
      await api.put(
        `/phonebooks/${id}`,
        {
          name,
          phone,
        }
      );

      alert("Contact berhasil diupdate");

      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Gagal update contact");
    }
  };

  return (
    <div className="container-edit">
      <h1>Edit Contact</h1>

      <input
        className="input-edit"
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br />
      <br />

      <input
        className="input-edit"
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <br />
      <br />

      <button
        className="button"
        onClick={updateContact}
      >
        Update
      </button>

      <button
        className="button"
        onClick={() => navigate("/")}
      >
        Back
      </button>
    </div>
  );
}

export default EditContact;