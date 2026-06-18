import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import '/src/styles/home.css';

import { useSelector, useDispatch } from "react-redux";
import { setContacts } from "../features/contacts/contactSlice";

function Home() {
  const dispatch = useDispatch();

  const contacts = useSelector(
    (state) => state.contacts.contacts
  );

  const total = useSelector(
    (state) => state.contacts.total
  );
  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState("asc");

  const [page, setPage] = useState(1);

  const totalPages = Math.max(
    1,
    Math.ceil(total / 10)
  );

  useEffect(() => {
    getContacts();
  }, [keyword, sort, page]);

  const getContacts = async () => {
    try {
      const response = await api.get(
        `/phonebooks?keyword=${keyword}&sort=${sort}&page=${page}`
      );

      dispatch(
        setContacts({
          contacts:
            response.data.phonebooks,
          total:
            response.data.total,
        })
      );

    } catch (error) {
      console.log(error);
    }
  };

  const deleteContact = async (id) => {
    const confirmDelete =
      window.confirm(
        "Yakin hapus contact?"
      );

    if (!confirmDelete) return;

    try {
      await api.delete(
        `/phonebooks/${id}`
      );

      getContacts();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1
          style={{
            textAlign: "center",
          }}
        >
          📱 Phonebook App
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <input
          className="input"
          type="text"
          placeholder="Search..."
          value={keyword}
          onChange={(e) => {
            setKeyword(
              e.target.value
            );

            setPage(1);
          }}
        />

        <button
          className="action-btn"
          onClick={() => {
            setSort(
              sort === "asc"
                ? "desc"
                : "asc"
            );

            setPage(1);
          }}
        >
          Sort {sort}
        </button>
        <Link
          to="/add"
          className="action-btn"
          style={{
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Add
        </Link>
        </div>

        <p>
          Total Contact: {total}
        </p>
      </div>
      
      <div className="body">
          {contacts.length === 0 ? (
          <p>
            Tidak ada contact ditemukan
          </p>
        ) : (
          contacts.map((contact) => (
            <div
              key={contact.id}
              className="card"
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center",
              }}
            >
              {contact.avatar ? (
                <img
                  src={`http://localhost:3001/uploads/${contact.avatar}`}
                  alt={contact.name}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    border:
                      "1px solid black",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    border:
                      "1px solid black",
                    display: "flex",
                    justifyContent:
                      "center",
                    alignItems:
                      "center",
                    fontSize: "40px",
                  }}
                >
                  👤
                </div>
              )}

              <div>
                <h3
                  style={{
                    margin: 0,
                  }}
                >
                  {contact.name}
                </h3>

                <p
                  style={{
                    margin:
                      "5px 0",
                  }}
                >
                  {contact.phone}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "10px",
                  }}
                >
                  <Link
                    to={`/edit/${contact.id}`}
                    className="edit-btn"
                  >
                    Edit
                  </Link>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteContact(
                        contact.id
                      )
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <button
            disabled={page === 1}
            onClick={() =>
              setPage(page - 1)
            }
          >
            Previous
          </button>

          <span>
            Page {page} of{" "}
            {totalPages}
          </span>

          <button
            disabled={
              page === totalPages
            }
            onClick={() =>
              setPage(page + 1)
            }
          >
            Next
          </button>
        </div>
    </div>
  );
}

export default Home;