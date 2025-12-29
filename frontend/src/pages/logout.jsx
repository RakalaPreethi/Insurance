useEffect(() => {
  const logout = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/logout/",
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );
    } catch (err) {
      console.error("Logout failed");
    } finally {
      localStorage.clear();
      navigate("/login", { replace: true });
    }
  };

  logout();
}, [navigate]);


