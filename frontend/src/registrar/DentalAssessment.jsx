import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    Box,
    Typography,
    TextField,
    Button,
    Grid,
    FormGroup,
    Card,
    FormControlLabel,
    Checkbox,
    Container,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import SaveIcon from '@mui/icons-material/Save';
import SchoolIcon from '@mui/icons-material/School';
import ListAltIcon from "@mui/icons-material/ListAlt";
import PersonIcon from "@mui/icons-material/Person";
import DescriptionIcon from "@mui/icons-material/Description";
import PsychologyIcon from "@mui/icons-material/Psychology";
import HowToRegIcon from '@mui/icons-material/HowToReg';
import UploadFileIcon from '@mui/icons-material/UploadFile';

const DentalAssessment = () => {
    const [applicantNumber, setApplicantNumber] = useState("");
    const [form, setForm] = useState({
        applicant_number: "",
        // General condition checkboxes
        dental_good_hygiene: 0,
        dental_presence_of_calculus_plaque: 0,
        dental_gingivitis: 0,
        dental_denture_wearer_up: 0,
        dental_denture_wearer_down: 0,
        dental_with_braces_up: 0,
        dental_with_braces_down: 0,
        dental_with_oral_hygiene_reliner: 0,
        // Medical history checkboxes
        dental_diabetes: 0,
        dental_hypertension: 0,
        dental_allergies: 0,
        dental_heart_disease: 0,
        dental_epilepsy: 0,
        dental_mental_illness: 0,
        dental_clotting_disorder: 0,
        // Tooth charts
        dental_upper_right: Array(8).fill(""),
        dental_upper_left: Array(8).fill(""),
        dental_lower_right: Array(8).fill(""),
        dental_lower_left: Array(8).fill(""),
    });


    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(4);

    const tabs1 = [
        { label: "Medical Applicant List", to: "/medical_applicant_list", icon: <ListAltIcon /> },
        { label: "Applicant Form", to: "/medical_dashboard1", icon: <HowToRegIcon /> },
        { label: "Submitted Documents", to: "/medical_requirements", icon: <UploadFileIcon /> }, // updated icon
        { label: "Medical History", to: "/medical_requirements_form", icon: <PersonIcon /> },
        { label: "Dental Assessment", to: "/dental_assessment", icon: <DescriptionIcon /> },
        { label: "Physical and Neurological Examination", to: "/physical_neuro_exam", icon: <SchoolIcon /> },
    ];
    // 🧠 Auto-fetch record on input
    useEffect(() => {
        if (applicantNumber.trim().length >= 9) {
            const debounce = setTimeout(() => fetchDentalData(applicantNumber), 500);
            return () => clearTimeout(debounce);
        }
    }, [applicantNumber]);

    const handleCheckbox = (e) => {
        const { name, checked } = e.target;
        setForm((prev) => ({ ...prev, [name]: checked ? 1 : 0 }));
    };

    const handleToothChange = (quadrant, index, value) => {
        setForm((prev) => {
            const updated = Array.isArray(prev[quadrant]) ? [...prev[quadrant]] : Array(8).fill("");
            updated[index] = value;
            return { ...prev, [quadrant]: updated };
        });
    };

    const fetchDentalData = async (number) => {
        if (!number) return;
        try {
            const res = await axios.get(`http://localhost:5000/api/dental-assessment/${number}`);
            const data = res.data;
            ["dental_upper_right", "dental_upper_left", "dental_lower_right", "dental_lower_left"].forEach((q) => {
                if (!Array.isArray(data[q])) data[q] = Array(8).fill("");
            });
            setForm(data);
        } catch (err) {
            console.warn("No dental record found, initializing new...");
            setForm((prev) => ({
                ...prev,
                applicant_number: number,
                dental_upper_right: Array(8).fill(""),
                dental_upper_left: Array(8).fill(""),
                dental_lower_right: Array(8).fill(""),
                dental_lower_left: Array(8).fill(""),
            }));
        }
    };

    const handleSave = async () => {
        try {
            await axios.put("http://localhost:5000/api/dental-assessment", {
                ...form,
                applicant_number: applicantNumber,
            });
            alert("Dental record saved successfully!");
        } catch (err) {
            console.error(err);
            alert("Failed to save record.");
        }
    };

    const toothOptions = [
        "Normal",
        "With Caries",
        "Amalgam",
        "Other Resto Mat",
        "Pontic",
        "Missing",
        "RF",
        "Unerrupted",
        "For EO",
        "FT",
        "Abutment",
        "RCT",
        "Impacted",
    ];

    const handleStepClick = (index, path) => {
        setActiveStep(index);
        navigate(path);
    };

    const renderToothRow = (title, quadrant) => (
        <Box sx={{ textAlign: "center" }}>
            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
                {title}
            </Typography>
            <Grid container spacing={1} justifyContent="center">
                {(form[quadrant] || Array(8).fill("")).map((val, i) => (
                    <Grid item key={i}>
                        <TextField
                            select
                            SelectProps={{ native: true }}
                            size="small"
                            value={val}
                            onChange={(e) => handleToothChange(quadrant, i, e.target.value)}
                            sx={{ width: 80 }}
                        >
                            <option value="">-</option>
                            {toothOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </TextField>
                        <Typography variant="caption">{i + 1}</Typography>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );

    return (
        <Box sx={{ height: "calc(100vh - 150px)", overflowY: "auto", p: 2 }}>
            {/* 🟥 HEADER SECTION */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h4" fontWeight="bold" color="maroon">
                    DENTAL ASSESSMENT
                </Typography>

                <TextField
                    variant="outlined"
                    placeholder="Search Student Number..."
                    size="small"
                    value={applicantNumber}
                    onChange={(e) => setApplicantNumber(e.target.value)}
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
                <Grid container spacing={3}>
                    {/* LEFT SIDE - General Condition */}
                    <Grid item xs={12} md={3}>
                        <Typography fontWeight="bold" mb={1}>
                            General Condition
                        </Typography>
                        <FormGroup>
                            {[
                                "dental_good_hygiene",
                                "dental_presence_of_calculus_plaque",
                                "dental_gingivitis",
                                "dental_denture_wearer_up",
                                "dental_denture_wearer_down",
                                "dental_with_braces_up",
                                "dental_with_braces_down",
                                "dental_with_oral_hygiene_reliner",
                            ].map((key) => (
                                <FormControlLabel
                                    key={key}
                                    control={<Checkbox checked={!!form[key]} onChange={handleCheckbox} name={key} />}
                                    label={key.replaceAll("dental_", "").replaceAll("_", " ")}
                                />
                            ))}
                        </FormGroup>
                    </Grid>

                    {/* CENTER - Tooth Charts */}
                    <Grid item xs={12} md={6}>
                        <Grid container spacing={2}>
                            <Grid item xs={6}>{renderToothRow("UPPER RIGHT", "dental_upper_right")}</Grid>
                            <Grid item xs={6}>{renderToothRow("UPPER LEFT", "dental_upper_left")}</Grid>
                            <Grid item xs={6}>{renderToothRow("LOWER RIGHT", "dental_lower_right")}</Grid>
                            <Grid item xs={6}>{renderToothRow("LOWER LEFT", "dental_lower_left")}</Grid>
                        </Grid>
                    </Grid>

                    {/* RIGHT SIDE - Medical History */}
                    <Grid item xs={12} md={3}>
                        <Typography fontWeight="bold" mb={1}>
                            Medical History
                        </Typography>
                        <FormGroup>
                            {[
                                "dental_diabetes",
                                "dental_hypertension",
                                "dental_allergies",
                                "dental_heart_disease",
                                "dental_epilepsy",
                                "dental_mental_illness",
                                "dental_clotting_disorder",
                            ].map((key) => (
                                <FormControlLabel
                                    key={key}
                                    control={<Checkbox checked={!!form[key]} onChange={handleCheckbox} name={key} />}
                                    label={key.replaceAll("dental_", "").replaceAll("_", " ")}
                                />
                            ))}
                        </FormGroup>
                    </Grid>
                </Grid>

                {/* 💾 Save Button */}

                <Box sx={{ textAlign: "left", pb: 2 }}>
                    <Button
                        variant="contained"
                        startIcon={<SaveIcon />}
                        onClick={handleSave}
                        sx={{
                            backgroundColor: '#800000', // maroon color
                            '&:hover': {
                                backgroundColor: '#660000', // darker maroon on hover
                            },
                        }}
                    >
                        Save Record
                    </Button>

                </Box>
            </Container>
        </Box>
    );
};

export default DentalAssessment;
