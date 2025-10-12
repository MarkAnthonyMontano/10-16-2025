import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    Box,
    Typography,
    TextField,
    Grid,
    Checkbox,
    FormControlLabel,
    Paper,
    Card,
    Button,
    Container,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

// ✅ Icons
import SchoolIcon from '@mui/icons-material/School';
import ListAltIcon from "@mui/icons-material/ListAlt";
import PersonIcon from "@mui/icons-material/Person";
import DescriptionIcon from "@mui/icons-material/Description";
import PsychologyIcon from "@mui/icons-material/Psychology";
import HowToRegIcon from '@mui/icons-material/HowToReg';
import UploadFileIcon from '@mui/icons-material/UploadFile';

import SearchIcon from "@mui/icons-material/Search";

const PhysicalNeuroExam = () => {
    const [studentNumber, setStudentNumber] = useState("");
    const [form, setForm] = useState({
        student_number: "",
        pne_mental_status_check: 0,
        pne_mental_status_text: "",
        pne_sensory_check: 0,
        pne_sensory_text: "",
        pne_cranial_nerve_check: 0,
        pne_cranial_nerve_text: "",
        pne_cerebellar_check: 0,
        pne_cerebellar_text: "",
        pne_motor_check: 0,
        pne_motor_text: "",
        pne_reflexes_check: 0,
        pne_reflexes_text: "",
        pne_findings_psychological: "",
        pne_recommendations: "",
    });

    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(5);

    const tabs1 = [
        { label: "Medical Applicant List", to: "/medical_applicant_list", icon: <ListAltIcon /> },
        { label: "Applicant Form", to: "/medical_dashboard1", icon: <HowToRegIcon /> },
        { label: "Submitted Documents", to: "/medical_requirements", icon: <UploadFileIcon /> }, // updated icon
        { label: "Medical History", to: "/medical_requirements_form", icon: <PersonIcon /> },
        { label: "Dental Assessment", to: "/dental_assessment", icon: <DescriptionIcon /> },
        { label: "Physical and Neurological Examination", to: "/physical_neuro_exam", icon: <SchoolIcon /> },
    ];
    // 🧠 Auto-fetch record
    useEffect(() => {
        if (studentNumber.trim().length >= 9) {
            const debounce = setTimeout(() => fetchRecord(studentNumber), 500);
            return () => clearTimeout(debounce);
        }
    }, [studentNumber]);

    const fetchRecord = async (number) => {
        if (!number) return;
        try {
            const res = await axios.get(`http://localhost:5000/api/physical-neuro/${number}`);
            setForm(res.data);
        } catch {
            setForm((prev) => ({ ...prev, student_number: number }));
        }
    };

    const handleCheckbox = (e) => {
        const { name, checked } = e.target;
        setForm((prev) => ({ ...prev, [name]: checked ? 1 : 0 }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        if (!studentNumber) return alert("Enter a student number first.");
        try {
            await axios.put("http://localhost:5000/api/physical-neuro", {
                ...form,
                student_number: studentNumber,
            });
            alert("Record saved successfully!");
        } catch (err) {
            console.error(err);
            alert("Save failed.");
        }
    };

    const fields = [
        { label: "Mental Status", check: "pne_mental_status_check", text: "pne_mental_status_text" },
        { label: "Sensory", check: "pne_sensory_check", text: "pne_sensory_text" },
        { label: "Cranial Nerve", check: "pne_cranial_nerve_check", text: "pne_cranial_nerve_text" },
        { label: "Cerebellar", check: "pne_cerebellar_check", text: "pne_cerebellar_text" },
        { label: "Motor", check: "pne_motor_check", text: "pne_motor_text" },
        { label: "Reflexes", check: "pne_reflexes_check", text: "pne_reflexes_text" },
    ];

    const handleStepClick = (index, path) => {
        setActiveStep(index);
        navigate(path);
    };

    return (
        <Box sx={{ height: "calc(100vh - 150px)", overflowY: "auto", p: 2 }}>
            {/* 🟥 HEADER SECTION */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h4" fontWeight="bold" color="maroon">
                    PHYSICAL AND NEUROLOGICAL EXAMINATION
                </Typography>

                <TextField
                    variant="outlined"
                    placeholder="Search Student Number..."
                    size="small"
                    value={studentNumber}
                    onChange={(e) => setStudentNumber(e.target.value)}
                    sx={{ width: 400 }}
                    InputProps={{
                        startAdornment: <SearchIcon sx={{ mr: 1, color: "gray" }} />,
                    }}
                />
            </Box>

            <hr style={{ border: "1px solid #ccc", width: "100%" }} />
            <div style={{ height: "20px" }}></div>

            {/* 🔹 Top Navigation Tabs */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%",
                    mb: 3,
                }}
            >
                {tabs1.map((tab, index) => (
                    <Card
                        key={index}
                        onClick={() => handleStepClick(index, tab.to)}
                        sx={{
                            flex: 1,
                            height: 100,
                            mx: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 2,
                            cursor: "pointer",
                            border: "2px solid #6D2323",
                            backgroundColor: activeStep === index ? "#6D2323" : "#E8C999",
                            color: activeStep === index ? "#fff" : "#000",
                            transition: "0.3s ease",
                            "&:hover": {
                                backgroundColor: activeStep === index ? "#5a1c1c" : "#f5d98f",
                            },
                        }}
                    >
                        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                            <Box sx={{ fontSize: 32, mb: 0.5 }}>{tab.icon}</Box>
                            <Typography sx={{ fontSize: 13, fontWeight: "bold", textAlign: "center" }}>
                                {tab.label}
                            </Typography>
                        </Box>
                    </Card>
                ))}
            </Box>

            {/* 🟩 FORM SECTION */}
            <Container
                maxWidth="100%"
                sx={{
                    backgroundColor: "#f1f1f1",
                    border: "2px solid black",
                    padding: 4,
                    borderRadius: 2,
                    boxShadow: 3,
                }}
            >
                {/* 🧠 Describe Abnormal Findings */}
                <Box sx={{ mb: 3 }}>
                    <Typography fontWeight="bold" sx={{ mb: 1 }}>
                        Describe Abnormal Findings
                    </Typography>
                    <Grid container spacing={1}>
                        {fields.map((field) => (
                            <Grid item xs={12} key={field.label}>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={!!form[field.check]}
                                                onChange={handleCheckbox}
                                                name={field.check}
                                            />
                                        }
                                        label={field.label}
                                        sx={{ minWidth: 160 }}
                                    />
                                    <TextField
                                        name={field.text}
                                        value={form[field.text]}
                                        onChange={handleChange}
                                        size="small"
                                        fullWidth
                                    />
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>



                <Box sx={{ mb: 3 }}>
                    <Typography fontWeight={600} mb={0.5}>
                        FINDINGS / ASSESSMENT / PSYCHOLOGICAL:
                    </Typography>
                    <TextField
                        label="Findings / Assessment / Psychological"
                        name="pne_findings_psychological"
                        value={form.pne_findings_psychological}
                        onChange={handleChange}
                        fullWidth
                        multiline
                        rows={3}
                        margin="dense"
                    />
                    <Typography fontWeight={600} mb={0.5}>
                        RECOMMENDATIONS:
                    </Typography>
                    <TextField
                        label="Recommendations"
                        name="pne_recommendations"
                        value={form.pne_recommendations}
                        onChange={handleChange}
                        fullWidth
                        multiline
                        rows={3}
                        margin="dense"
                    />
                </Box>

                {/* 💾 Save Button */}
                <Box sx={{ textAlign: "center", pb: 2 }}>
                    <Button variant="contained" color="success" onClick={handleSave}>
                        Save Record
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default PhysicalNeuroExam;
