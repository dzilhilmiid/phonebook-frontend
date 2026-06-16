import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import '/src/styles/add.css'


function AddContact() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const saveContact = async () => {
    try {
      if (!name || !phone) {
        alert("Name dan Phone wajib diisi");
        return;
      }

      setLoading(true);

      const response = await api.post(
        "/phonebooks",
        {
          name,
          phone,
        }
      );

      const newContact = response.data;

      if (avatar) {
        const formData = new FormData();

        formData.append(
          "avatar",
          avatar
        );

        await api.put(
          `/phonebooks/${newContact.id}/avatar`,
          formData
        );
      }

      navigate("/");

    } catch (error) {
      console.log(error);

      alert("Gagal menyimpan contact");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-container">
      <h1 className="add-title">
        Add Contact
      </h1>

      <input
        className="add-input"
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        className="add-input"
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <input
        className="file-input"
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file =
            e.target.files[0];

          setAvatar(file);

          if (file) {
            setPreview(
              URL.createObjectURL(file)
            );
          } else {
            setPreview(null);
          }
        }}
      />

      {preview && (
        <img
          src={preview}
          alt="Preview"
          style={{
            width: "100px",
            height: "100px",
            objectFit: "cover",
            borderRadius: "50%",
            border: "1px solid black",
          }}
        />
      )}

      <button
        className="save-btn"
        onClick={saveContact}
        disabled={loading}
      >
        {loading
          ? "Saving..."
          : "Save"}
      </button>
    </div>
  );
}

export default AddContact;