import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../../stores/authStore";
import "/src/style.css";

const Profile = () => {
    const navigate = useNavigate();
    const user = useAuthStore((state) => state.user);
    const changePassword = useAuthStore((state) => state.changePassword);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    useEffect(() => {
        if (!user) {
            navigate("/");
        }
    }, [user, navigate]);

    useEffect(() => {
        document.body.classList.add("auth-page");

        return () => {
            document.body.classList.remove("auth-page");
        };
    }, []);

    const handleChangePassword = () => {
        const result = changePassword({ newPassword, confirmPassword });

        if (!result.success) {
            alert(result.message);
            return;
        }

        alert("Kata sandi berhasil diperbarui!");
        navigate("/home");
    };

    return (
        <div className="container">
            <h2 className="profile-title">Profil</h2>
            {user && <p className="profile-info"><strong>Username:</strong> {user.username}</p>}
            <div className="form_group">
                <label>Kata Sandi Baru</label>
                <input className="form_input"
                    type="password"
                    placeholder="Masukkan kata sandi baru"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                />
            </div>
            <div className="form_group">
                <label>Konfirmasi Kata Sandi</label>
                <input className="form_input"
                    type="password"
                    placeholder="Konfirmasi kata sandi baru"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
            </div>
            <button className="form_button" onClick={handleChangePassword}>
                Ubah Kata Sandi
            </button>
        </div>
    );
};

export default Profile;
