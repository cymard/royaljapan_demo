"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
// import { useNavigate } from "react-router-dom";
const baseurl = process.env.NEXT_PUBLIC_API_BASE_URL;

function UserList() {
  // const navigate = useNavigate()
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    if (!baseurl) {
      setLoading(false);
      setError("APIの設定が見つかりません。管理者にお問い合わせください。");
      return;
    }

    var userData = JSON.parse(localStorage.getItem("userData")) || null;
    if (userData) {
      var token = userData.token;
      let config = {
        method: "get",
        url: `${baseurl}/api/get-users`,
        headers: {
          Authorization: "Bearer " + token,
        },
      };
      setLoading(true);
      setError(null);
      axios(config)
        .then((response) => {
          setUsers(response.data.users);
          setLoading(false);
        })
        .catch((err) => {
          setLoading(false);
          if (err.response && err.response.status == 401) {
            localStorage.clear();
            window.location.assign("/admin/login");
          } else {
            setError("ユーザーの読み込み中にエラーが発生しました。");
          }
        });
    } else {
      setLoading(false);
      window.location.assign("/admin/login");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="product-card">
          <div className="product-card-title">登録者一覧</div>
          {error && (
            <div style={{
              backgroundColor: "#fee",
              border: "1px solid #fcc",
              borderRadius: "4px",
              padding: "15px 20px",
              margin: "20px 0",
              color: "#c33",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              <span style={{ flex: 1 }}>{error}</span>
              <button
                onClick={() => {
                  setError(null);
                  getData();
                }}
                style={{
                  marginLeft: "15px",
                  padding: "5px 15px",
                  backgroundColor: "#c33",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "12px"
                }}
              >
                再試行する
              </button>
            </div>
          )}
          <div className="product-card-items">
            {loading ? (
              <div style={{ 
                display: "flex", 
                justifyContent: "center", 
                alignItems: "center", 
                padding: "40px" 
              }}>
                <div 
                  style={{
                    width: "40px",
                    height: "40px",
                    border: "4px solid #f3f3f3",
                    borderTop: "4px solid #3498db",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite"
                  }}
                ></div>
                <style dangerouslySetInnerHTML={{
                  __html: `
                    @keyframes spin {
                      0% { transform: rotate(0deg); }
                      100% { transform: rotate(360deg); }
                    }
                  `
                }} />
              </div>
            ) : users.length === 0 && !error ? (
              <div
                style={{
                  padding: "30px",
                  textAlign: "center",
                  color: "#555",
                  fontSize: "14px"
                }}
              >
                ユーザーが見つかりません。
              </div>
            ) : (
            <table>
              <thead style={{ backgroundColor: "#F1F3F9" }}>
                <tr>
                  <td
                    style={{
                      width: "60px",
                      border: "solid 1px",
                      textAlign: "center",
                      margin: 0,
                    }}
                  >
                    No
                  </td>
                  <td
                    style={{
                      width: "80px",
                      border: "solid 1px",
                      textAlign: "center",
                      margin: 0,
                    }}
                  >
                    お名前
                  </td>
                  <td
                    style={{
                      width: "120px",
                      border: "solid 1px",
                      textAlign: "center",
                      margin: 0,
                    }}
                  >
                    ログインID
                  </td>
                  {/* <td  style={{width:"120px", border:"solid 1px", textAlign:"center",  margin:0}}>登録日時</td> */}
                  <td
                    style={{
                      width: "600px",
                      border: "solid 1px",
                      textAlign: "center",
                      margin: 0,
                    }}
                  >
                    URL
                  </td>
                  <td
                    style={{
                      width: "120px",
                      border: "solid 1px",
                      textAlign: "center",
                      margin: 0,
                    }}
                  ></td>
                </tr>
              </thead>
              <tbody>
                {users.map((item, index) => (
                  <tr key={index}>
                    <td
                      style={{
                        width: "80px",
                        border: "solid 1px",
                        textAlign: "center",
                        margin: 0,
                      }}
                    >
                      {index + 1}
                    </td>
                    <td
                      style={{
                        width: "80px",
                        border: "solid 1px",
                        textAlign: "center",
                        margin: 0,
                      }}
                    >
                      {item.username}
                    </td>
                    <td
                      style={{
                        width: "120px",
                        border: "solid 1px",
                        textAlign: "center",
                        margin: 0,
                      }}
                    >
                      {item.email}
                    </td>
                    {/* <td  style={{width:"120px", border:"solid 1px", textAlign:"center",  margin:0}}>登録日時</td> */}
                    <td
                      style={{
                        width: "600px",
                        border: "solid 1px",
                        textAlign: "center",
                        margin: 0,
                      }}
                    >{`https://royaljapan.asia/${item.id}`}</td>
                    <td
                      style={{
                        width: "120px",
                        border: "solid 1px",
                        textAlign: "center",
                        margin: 0,
                      }}
                    >
                      <button
                        onClick={() => router.push(`/admin/user/${item.id}`)}
                        style={{ padding: "5px 15px" }}
                      >
                        {" "}
                        設定{" "}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default UserList;
