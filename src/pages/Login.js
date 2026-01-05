import React, { useState } from "react";
import {
    Box,
    Button,
    Card,
    Typography,
    TextField,
    useTheme,
    InputAdornment,
    IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff, Person, Lock } from "@mui/icons-material";

function Login() {
    const theme = useTheme();
    const [showPassword, setShowPassword] = useState(false);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({});

    const handleTogglePassword = () => {
        setShowPassword((prev) => !prev);
    };
    const validate = () => {
        const newErrors = {};

        if (!username.trim()) newErrors.username = "Username is required";

        if (!password.trim()) {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        } else if (!/[A-Z]/.test(password)) {
            newErrors.password = "Password must contain at least 1 uppercase letter";
        } else if (!/[a-z]/.test(password)) {
            newErrors.password = "Password must contain at least 1 lowercase letter";
        } else if (!/[0-9]/.test(password)) {
            newErrors.password = "Password must contain at least 1 number";
        } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            newErrors.password = "Password must contain at least 1 symbol";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };



    const handleLogin = () => {
        if (!validate()) return;
        window.location.href = "/dashboard";


        // if (username === "admin" && password === "admin") {
        //     localStorage.setItem("isLoggedIn", "true");
        //     window.location.href = "/dashboard";
        // } else {
        //     setErrors({ general: "Invalid username or password" });
        // }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            }}
        >
            <Card
                sx={{
                    width: 360,
                    p: 4,
                    boxShadow: 4,
                    borderRadius: 3,
                }}
            >
                <Typography
                    variant="h5"
                    mb={3}
                    sx={{
                        color: theme.palette.primary.main,
                        fontWeight: 600,
                        textAlign: "center",
                    }}
                >
                    Employee Login
                </Typography>

                {/* Username Field */}
                <TextField
                    fullWidth
                    placeholder="Username"
                    margin="normal"
                    variant="outlined"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    error={!!errors.username}
                    helperText={errors.username}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Person color="action" />
                            </InputAdornment>
                        ),
                    }}
                />

                {/* Password Field */}
                <TextField
                    fullWidth
                    placeholder="Password"
                    type={showPassword ? "text" : "password"}
                    margin="normal"
                    variant="outlined"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={!!errors.password || !!errors.general}
                    helperText={errors.password || errors.general}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Lock color="action" />
                            </InputAdornment>
                        ),
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton onClick={handleTogglePassword} edge="end">
                                    {showPassword ? <Visibility /> : <VisibilityOff />}
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />

                <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{
                        mt: 3,
                        backgroundColor: theme.palette.primary.main,
                        "&:hover": { backgroundColor: theme.palette.primary.dark },
                    }}
                    onClick={handleLogin}
                >
                    Login
                </Button>
            </Card>
        </Box>
    );
}

export default Login;
