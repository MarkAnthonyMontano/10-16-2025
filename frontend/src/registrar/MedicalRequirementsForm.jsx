import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  TextField,
  Typography,
  Button,
  Grid,
  Card,
  Container,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import SchoolIcon from '@mui/icons-material/School';
import ListAltIcon from "@mui/icons-material/ListAlt";
import PersonIcon from "@mui/icons-material/Person";
import DescriptionIcon from "@mui/icons-material/Description";
import PsychologyIcon from "@mui/icons-material/Psychology";
import HowToRegIcon from '@mui/icons-material/HowToReg';
import UploadFileIcon from '@mui/icons-material/UploadFile'; 
import Search from '@mui/icons-material/Search';



const MedicalRequirements = () => {
  const [studentNumber, setStudentNumber] = useState("");
  const [form, setForm] = useState({
    student_number: "",
    age_onset: "",
    genital_enlargement: "",
    pubic_hair: "",
    height: "",
    weight: "",
    bmi: "",
    interpretation: "",
    heart_rate: "",
    respiratory_rate: "",
    o2_saturation: "",
    blood_pressure: "",
    vision_acuity: "",
    general_survey: "",
    skin: "",
    eyes: "",
    ent: "",
    neck: "",
    heart: "",
    chest_lungs: "",
    abdomen: "",
    musculoskeletal: "",
    breast_exam: "",
    genitalia_smr: "",
    penis: "",
  });

  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(3);

const tabs1 = [
    { label: "Medical Applicant List", to: "/medical_applicant_list", icon: <ListAltIcon /> },
    { label: "Applicant Form", to: "/medical_dashboard1", icon: <HowToRegIcon /> },
    { label: "Submitted Documents", to: "/medical_requirements", icon: <UploadFileIcon /> }, // updated icon
    { label: "Medical History", to: "/medical_requirements_form", icon: <PersonIcon /> },
    { label: "Dental Assessment", to: "/dental_assessment", icon: <DescriptionIcon /> },
    { label: "Physical and Neurological Examination", to: "/physical_neuro_exam", icon: <SchoolIcon /> },
];
  // 🔍 Auto-fetch record on typing
  useEffect(() => {
    if (studentNumber.trim().length >= 9) {
      const debounce = setTimeout(() => fetchMedicalData(studentNumber), 500);
      return () => clearTimeout(debounce);
    }
  }, [studentNumber]);

  const fetchMedicalData = async (number) => {
    if (!number) return;
    try {
      const res = await axios.get(
        `http://localhost:5000/api/medical-requirements/${number}`
      );
      setForm(res.data);
      console.log("Record loaded:", res.data);
    } catch (err) {
      console.warn("No record yet for this student.");
      setForm((prev) => ({ ...prev, student_number: number }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value, student_number: studentNumber });
  };

  const handleSave = async () => {
    if (!studentNumber) return alert("Enter a student number first.");
    try {
      await axios.put("http://localhost:5000/api/medical-requirements", {
        ...form,
        student_number: studentNumber,
      });
      alert("Record saved successfully!");
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save record.");
    }
  };

 const handleStepClick = (index, path) => {
        setActiveStep(index);
        navigate(path);
    };


  return (
    <Box sx={{ height: "calc(100vh - 150px)", overflowY: "auto", p: 2 }}>
      {/* 🟥 HEADER SECTION */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4" fontWeight="bold" color="maroon">
          MEDICAL & PHYSICAL EXAMINATION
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

      {/* 🟩 FORM CONTAINER */}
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
        <Grid container spacing={2}>
          {/* LEFT COLUMN */}
          <Grid item xs={12} md={4}>
            <Typography fontWeight="bold" mb={1}>
              Pubertal History
            </Typography>
            <TextField
              label="Age of Onset"
              name="age_onset"
              value={form.age_onset}
              onChange={handleChange}
              fullWidth
              size="small"
              margin="dense"
            />
            <TextField
              label="Genital Enlargement"
              name="genital_enlargement"
              value={form.genital_enlargement}
              onChange={handleChange}
              fullWidth
              size="small"
              margin="dense"
            />
            <TextField
              label="Pubic Hair"
              name="pubic_hair"
              value={form.pubic_hair}
              onChange={handleChange}
              fullWidth
              size="small"
              margin="dense"
            />
          </Grid>

          {/* CENTER COLUMN */}
          <Grid item xs={12} md={4}>
            <Typography fontWeight="bold" mb={1}>
              Physical Examination
            </Typography>
            {[
              "height",
              "weight",
              "bmi",
              "interpretation",
              "heart_rate",
              "respiratory_rate",
              "o2_saturation",
              "blood_pressure",
              "vision_acuity",
            ].map((field) => (
              <TextField
                key={field}
                label={field.replaceAll("_", " ").toUpperCase()}
                name={field}
                value={form[field]}
                onChange={handleChange}
                fullWidth
                size="small"
                margin="dense"
              />
            ))}
          </Grid>

          {/* RIGHT COLUMN */}
          <Grid item xs={12} md={4}>
            <Typography fontWeight="bold" mb={1}>
              Findings
            </Typography>
            {[
              "general_survey",
              "skin",
              "eyes",
              "ent",
              "neck",
              "heart",
              "chest_lungs",
              "abdomen",
              "musculoskeletal",
              "breast_exam",
              "genitalia_smr",
              "penis",
            ].map((field) => (
              <TextField
                key={field}
                label={field.replaceAll("_", " ").toUpperCase()}
                name={field}
                value={form[field]}
                onChange={handleChange}
                fullWidth
                size="small"
                margin="dense"
              />
            ))}
          </Grid>
        </Grid>

        {/* 💾 SAVE BUTTON */}
        <Box sx={{ mt: 3, textAlign: "center", pb: 2 }}>
          <Button variant="contained" color="success" onClick={handleSave}>
            Save Record
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default MedicalRequirements;
