import { useState, useEffect, useMemo, useRef } from 'react';
import { Search, RefreshCw, X, Star } from 'lucide-react';

const CONSTITUENCIES = [
  // Thiruvallur District
  { ac: 1, name: "Gummidipoondi", nameTa: "à®•à¯à®®à¯à®®à®¿à®Ÿà®¿à®ªà¯à®ªà¯‚à®£à¯à®Ÿà®¿", district: "Thiruvallur", reserved: false },
  { ac: 2, name: "Ponneri", nameTa: "à®ªà¯Šà®©à¯à®©à¯‡à®°à®¿", district: "Thiruvallur", reserved: "SC" },
  { ac: 3, name: "Tiruttani", nameTa: "à®¤à®¿à®°à¯à®¤à¯à®¤à®£à®¿", district: "Thiruvallur", reserved: false },
  { ac: 4, name: "Thiruvallur", nameTa: "à®¤à®¿à®°à¯à®µà®³à¯à®³à¯‚à®°à¯", district: "Thiruvallur", reserved: false },
  { ac: 5, name: "Poonamallee", nameTa: "à®ªà¯‚à®¨à¯à®¤à®®à®²à¯à®²à®¿", district: "Thiruvallur", reserved: "SC" },
  { ac: 6, name: "Avadi", nameTa: "à®†à®µà®Ÿà®¿", district: "Thiruvallur", reserved: false },
  // Chennai District
  { ac: 7, name: "Maduravoyal", nameTa: "à®®à®¤à¯à®°à®µà®¾à®¯à®²à¯", district: "Chennai", reserved: false },
  { ac: 8, name: "Ambattur", nameTa: "à®…à®®à¯à®ªà®¤à¯à®¤à¯‚à®°à¯", district: "Chennai", reserved: false },
  { ac: 9, name: "Madavaram", nameTa: "à®®à®¾à®Ÿà®µà®¾à®°à®®à¯", district: "Chennai", reserved: false },
  { ac: 10, name: "Thiruvottiyur", nameTa: "à®¤à®¿à®°à¯à®µà¯Šà®±à¯à®±à®¿à®¯à¯‚à®°à¯", district: "Chennai", reserved: false },
  { ac: 11, name: "Dr. Radhakrishnan Nagar", nameTa: "à®Ÿà®¾à®•à¯à®Ÿà®°à¯ à®°à®¾à®¤à®¾à®•à®¿à®°à¯à®·à¯à®£à®©à¯ à®¨à®•à®°à¯", district: "Chennai", reserved: false },
  { ac: 12, name: "Perambur", nameTa: "à®ªà¯†à®°à®®à¯à®ªà¯‚à®°à¯", district: "Chennai", reserved: false },
  { ac: 13, name: "Kolathur", nameTa: "à®•à¯Šà®³à®¤à¯à®¤à¯‚à®°à¯", district: "Chennai", reserved: false },
  { ac: 14, name: "Villivakkam", nameTa: "à®µà®¿à®²à®¿à®µà®¾à®•à¯à®•à®®à¯", district: "Chennai", reserved: false },
  { ac: 15, name: "Thiru-Vi-Ka-Nagar", nameTa: "à®¤à®¿à®°à¯ à®µà®¿ à®• à®¨à®•à®°à¯", district: "Chennai", reserved: "SC" },
  { ac: 16, name: "Egmore", nameTa: "à®Žà®´à¯à®®à¯à®ªà¯‚à®°à¯", district: "Chennai", reserved: "SC" },
  { ac: 17, name: "Royapuram", nameTa: "à®°à®¾à®¯à®ªà¯à®°à®®à¯", district: "Chennai", reserved: false },
  { ac: 18, name: "Harbour", nameTa: "à®¤à¯à®±à¯ˆà®®à¯à®•à®®à¯", district: "Chennai", reserved: false },
  { ac: 19, name: "Chepauk-Thiruvallikeni", nameTa: "à®šà¯‡à®ªà¯à®ªà®¾à®•à¯à®•à®®à¯-à®¤à®¿à®°à¯à®µà®²à¯à®²à®¿à®•à¯à®•à¯‡à®£à®¿", district: "Chennai", reserved: false },
  { ac: 20, name: "Thousand Lights", nameTa: "à®†à®¯à®¿à®°à®®à¯ à®µà®¿à®³à®•à¯à®•à¯", district: "Chennai", reserved: false },
  { ac: 21, name: "Anna Nagar", nameTa: "à®…à®£à¯à®£à®¾ à®¨à®•à®°à¯", district: "Chennai", reserved: false },
  { ac: 22, name: "Virugampakkam", nameTa: "à®µà®¿à®°à¯à®•à®®à¯à®ªà®¾à®•à¯à®•à®®à¯", district: "Chennai", reserved: false },
  { ac: 23, name: "Saidapet", nameTa: "à®šà¯ˆà®¤à®¾à®ªà¯à®ªà¯‡à®Ÿà¯à®Ÿà¯ˆ", district: "Chennai", reserved: false },
  { ac: 24, name: "Thiyagarayanagar", nameTa: "à®¤à®¿à®¯à®¾à®•à®°à®¾à®¯ à®¨à®•à®°à¯", district: "Chennai", reserved: false },
  { ac: 25, name: "Mylapore", nameTa: "à®®à®¯à®¿à®²à®¾à®ªà¯à®ªà¯‚à®°à¯", district: "Chennai", reserved: false },
  { ac: 26, name: "Velachery", nameTa: "à®µà¯‡à®³à®šà¯à®šà¯‡à®°à®¿", district: "Chennai", reserved: false },
  { ac: 27, name: "Sholinganallur", nameTa: "à®šà¯‹à®´à®¿à®™à¯à®•à®¨à®²à¯à®²à¯‚à®°à¯", district: "Chennai", reserved: false },
  // Kancheepuram District
  { ac: 28, name: "Alandur", nameTa: "à®…à®²à®¨à¯à®¤à¯‚à®°à¯", district: "Kancheepuram", reserved: false },
  { ac: 29, name: "Sriperumbudur", nameTa: "à®¸à¯à®°à¯€à®ªà¯†à®°à¯à®®à¯à®ªà¯à®¤à¯‚à®°à¯", district: "Kancheepuram", reserved: "SC" },
  { ac: 30, name: "Pallavaram", nameTa: "à®ªà®²à¯à®²à®¾à®µà®°à®®à¯", district: "Kancheepuram", reserved: false },
  { ac: 31, name: "Tambaram", nameTa: "à®¤à®¾à®®à¯à®ªà®°à®®à¯", district: "Kancheepuram", reserved: false },
  { ac: 32, name: "Chengalpattu", nameTa: "à®šà¯†à®™à¯à®•à®²à¯à®ªà®Ÿà¯à®Ÿà¯", district: "Kancheepuram", reserved: false },
  { ac: 33, name: "Thiruporur", nameTa: "à®¤à®¿à®°à¯à®ªà¯à®ªà¯‹à®°à¯‚à®°à¯", district: "Kancheepuram", reserved: false },
  { ac: 34, name: "Cheyyur", nameTa: "à®šà¯†à®¯à¯à®¯à¯‚à®°à¯", district: "Kancheepuram", reserved: "SC" },
  { ac: 35, name: "Madurantakam", nameTa: "à®®à®¤à¯à®°à®¾à®¨à¯à®¤à®•à®®à¯", district: "Kancheepuram", reserved: "SC" },
  { ac: 36, name: "Uthiramerur", nameTa: "à®‰à®¤à¯à®¤à®¿à®°à®®à¯‡à®°à¯‚à®°à¯", district: "Kancheepuram", reserved: false },
  { ac: 37, name: "Kancheepuram", nameTa: "à®•à®¾à®žà¯à®šà®¿à®ªà¯à®°à®®à¯", district: "Kancheepuram", reserved: false },
  // Ranipet District
  { ac: 38, name: "Arakkonam", nameTa: "à®…à®°à®•à¯à®•à¯‹à®£à®®à¯", district: "Ranipet", reserved: "SC" },
  { ac: 39, name: "Sholingur", nameTa: "à®šà¯‹à®³à®¿à®™à¯à®•à®°à¯", district: "Ranipet", reserved: false },
  // Vellore District
  { ac: 40, name: "Katpadi", nameTa: "à®•à®¾à®Ÿà¯à®ªà®¾à®Ÿà®¿", district: "Vellore", reserved: false },
  { ac: 41, name: "Ranipet", nameTa: "à®°à®¾à®£à®¿à®ªà¯à®ªà¯‡à®Ÿà¯à®Ÿà¯ˆ", district: "Ranipet", reserved: false },
  { ac: 42, name: "Arcot", nameTa: "à®†à®±à¯à®•à®¾à®Ÿà¯", district: "Vellore", reserved: false },
  { ac: 43, name: "Vellore", nameTa: "à®µà¯‡à®²à¯‚à®°à¯", district: "Vellore", reserved: false },
  { ac: 44, name: "Anaikattu", nameTa: "à®†à®©à¯ˆà®•à®Ÿà¯à®Ÿà¯", district: "Vellore", reserved: false },
  { ac: 45, name: "Kilvaithinankuppam", nameTa: "à®•à®¿à®²à¯à®µà¯ˆà®¤à®¿à®©à®©à¯à®•à¯à®ªà¯à®ªà®®à¯", district: "Vellore", reserved: "SC" },
  // Tirupattur District
  { ac: 46, name: "Gudiyatham", nameTa: "à®•à¯à®Ÿà®¿à®¯à®¾à®¤à¯à®¤à®®à¯", district: "Tirupattur", reserved: "SC" },
  { ac: 47, name: "Vaniyambadi", nameTa: "à®µà®¾à®£à®¿à®¯à®®à¯à®ªà®¾à®Ÿà®¿", district: "Tirupattur", reserved: false },
  { ac: 48, name: "Ambur", nameTa: "à®†à®®à¯à®ªà¯‚à®°à¯", district: "Tirupattur", reserved: false },
  { ac: 49, name: "Jolarpet", nameTa: "à®œà¯‹à®²à®¾à®°à¯à®ªà¯‡à®Ÿà¯à®Ÿà¯ˆ", district: "Tirupattur", reserved: false },
  { ac: 50, name: "Tiruppattur", nameTa: "à®¤à®¿à®°à¯à®ªà¯à®ªà®¤à¯à®¤à¯‚à®°à¯", district: "Tirupattur", reserved: false },
  // Krishnagiri District
  { ac: 51, name: "Uthangarai", nameTa: "à®‰à®¤à¯à®¤à®©à®•à®°à¯ˆ", district: "Krishnagiri", reserved: "SC" },
  { ac: 52, name: "Bargur", nameTa: "à®ªà®°à¯à®•à¯‚à®°à¯", district: "Krishnagiri", reserved: false },
  { ac: 53, name: "Krishnagiri", nameTa: "à®•à®¿à®°à¯à®·à¯à®£à®•à®¿à®°à®¿", district: "Krishnagiri", reserved: false },
  { ac: 54, name: "Veppanahalli", nameTa: "à®µà¯‡à®ªà¯à®ªà®©à®¹à®³à¯à®³à®¿", district: "Krishnagiri", reserved: false },
  { ac: 55, name: "Hosur", nameTa: "à®“à®šà¯‚à®°à¯", district: "Krishnagiri", reserved: false },
  { ac: 56, name: "Thalli", nameTa: "à®¤à®³à¯à®³à®¿", district: "Krishnagiri", reserved: false },
  // Dharmapuri District
  { ac: 57, name: "Palacode", nameTa: "à®ªà®¾à®²à®•à¯à®•à¯‹à®Ÿà¯", district: "Dharmapuri", reserved: false },
  { ac: 58, name: "Pennagaram", nameTa: "à®ªà¯†à®©à¯à®©à®¾à®•à®°à®®à¯", district: "Dharmapuri", reserved: false },
  { ac: 59, name: "Dharmapuri", nameTa: "à®¤à®°à¯à®®à®ªà¯à®°à®¿", district: "Dharmapuri", reserved: false },
  { ac: 60, name: "Pappireddippatti", nameTa: "à®ªà®¾à®ªà¯à®ªà®¿à®°à¯†à®Ÿà¯à®Ÿà®¿à®ªà¯à®ªà®Ÿà¯à®Ÿà®¿", district: "Dharmapuri", reserved: false },
  { ac: 61, name: "Harur", nameTa: "à®†à®°à¯‚à®°à¯", district: "Dharmapuri", reserved: "SC" },
  // Tiruvannamalai District
  { ac: 62, name: "Chengam", nameTa: "à®šà¯†à®™à¯à®•à®®à¯", district: "Tiruvannamalai", reserved: "SC" },
  { ac: 63, name: "Tiruvannamalai", nameTa: "à®¤à®¿à®°à¯à®µà®£à¯à®£à®¾à®®à®²à¯ˆ", district: "Tiruvannamalai", reserved: false },
  { ac: 64, name: "Kilpennathur", nameTa: "à®•à¯€à®´à¯à®ªà¯†à®£à¯à®£à®¾à®¤à¯à®¤à¯‚à®°à¯", district: "Tiruvannamalai", reserved: false },
  { ac: 65, name: "Kalasapakkam", nameTa: "à®•à®²à®šà®ªà¯à®ªà®¾à®•à¯à®•à®®à¯", district: "Tiruvannamalai", reserved: false },
  { ac: 66, name: "Polur", nameTa: "à®ªà¯‹à®³à¯‚à®°à¯", district: "Tiruvannamalai", reserved: false },
  { ac: 67, name: "Arani", nameTa: "à®†à®°à®£à®¿", district: "Tiruvannamalai", reserved: false },
  { ac: 68, name: "Cheyyar", nameTa: "à®šà¯†à®¯à¯à®¯à®¾à®±à¯", district: "Tiruvannamalai", reserved: false },
  { ac: 69, name: "Vandavasi", nameTa: "à®µà®¨à¯à®¤à®µà®¾à®šà®¿", district: "Tiruvannamalai", reserved: "SC" },
  // Viluppuram District
  { ac: 70, name: "Gingee", nameTa: "à®šà¯†à®žà¯à®šà®¿", district: "Viluppuram", reserved: false },
  { ac: 71, name: "Mailam", nameTa: "à®®à¯ˆà®²à®®à¯", district: "Viluppuram", reserved: false },
  { ac: 72, name: "Tindivanam", nameTa: "à®¤à®¿à®£à¯à®Ÿà®¿à®µà®©à®®à¯", district: "Viluppuram", reserved: false },
  { ac: 73, name: "Vanur", nameTa: "à®µà®¾à®©à¯‚à®°à¯", district: "Viluppuram", reserved: "SC" },
  { ac: 74, name: "Villupuram", nameTa: "à®µà®¿à®´à¯à®ªà¯à®ªà¯à®°à®®à¯", district: "Viluppuram", reserved: false },
  { ac: 75, name: "Vikravandi", nameTa: "à®µà®¿à®•à¯à®•à®¿à®°à®µà®¾à®£à¯à®Ÿà®¿", district: "Viluppuram", reserved: false },
  // Kallakurichi District
  { ac: 76, name: "Tirukkoyilur", nameTa: "à®¤à®¿à®°à¯à®•à¯à®•à¯‹à®µà®¿à®²à¯‚à®°à¯", district: "Kallakurichi", reserved: false },
  { ac: 77, name: "Ulundurpettai", nameTa: "à®‰à®³à¯à®¨à¯à®¤à¯‚à®°à¯à®ªà¯‡à®Ÿà¯à®Ÿà¯ˆ", district: "Kallakurichi", reserved: false },
  { ac: 78, name: "Rishivandiyam", nameTa: "à®°à®¿à®·à®¿à®µà®¨à¯à®¤à®¿à®¯à®®à¯", district: "Kallakurichi", reserved: false },
  { ac: 79, name: "Sankarapuram", nameTa: "à®šà®™à¯à®•à®°à®ªà¯à®°à®®à¯", district: "Kallakurichi", reserved: false },
  { ac: 80, name: "Kallakurichi", nameTa: "à®•à®³à¯à®³à®•à¯à®•à¯à®±à®¿à®šà¯à®šà®¿", district: "Kallakurichi", reserved: "SC" },
  // Salem District
  { ac: 81, name: "Gangavalli", nameTa: "à®•à®™à¯à®•à®µà®²à¯à®²à®¿", district: "Salem", reserved: "SC" },
  { ac: 82, name: "Attur", nameTa: "à®†à®¤à¯à®¤à¯‚à®°à¯", district: "Salem", reserved: "SC" },
  { ac: 83, name: "Yercaud", nameTa: "à®¯à¯‡à®°à¯à®•à®¾à®Ÿà¯", district: "Salem", reserved: "ST" },
  { ac: 84, name: "Omalur", nameTa: "à®“à®®à®²à¯‚à®°à¯", district: "Salem", reserved: false },
  { ac: 85, name: "Mettur", nameTa: "à®®à¯‡à®Ÿà¯à®Ÿà¯‚à®°à¯", district: "Salem", reserved: false },
  { ac: 86, name: "Edappadi", nameTa: "à®à®Ÿà®ªà¯à®ªà®¾à®Ÿà®¿", district: "Salem", reserved: false },
  { ac: 87, name: "Sankari", nameTa: "à®šà®™à¯à®•à®•à®¿à®°à®¿", district: "Salem", reserved: false },
  { ac: 88, name: "Salem (West)", nameTa: "à®šà¯‡à®²à®®à¯ (à®®à¯‡à®±à¯à®•à¯)", district: "Salem", reserved: false },
  { ac: 89, name: "Salem (North)", nameTa: "à®šà¯‡à®²à®®à¯ (à®µà®Ÿà®•à¯à®•à¯)", district: "Salem", reserved: false },
  { ac: 90, name: "Salem (South)", nameTa: "à®šà¯‡à®²à®®à¯ (à®¤à¯†à®±à¯à®•à¯)", district: "Salem", reserved: false },
  { ac: 91, name: "Veerapandi", nameTa: "à®µà¯€à®°à®ªà®¾à®£à¯à®Ÿà®¿", district: "Salem", reserved: false },
  // Namakkal District
  { ac: 92, name: "Rasipuram", nameTa: "à®°à®¾à®šà®¿à®ªà¯à®°à®®à¯", district: "Namakkal", reserved: "SC" },
  { ac: 93, name: "Senthamangalam", nameTa: "à®šà¯†à®¨à¯à®¤à®®à®™à¯à®•à®²à®®à¯", district: "Namakkal", reserved: "ST" },
  { ac: 94, name: "Namakkal", nameTa: "à®¨à®¾à®®à®•à¯à®•à®²à¯", district: "Namakkal", reserved: false },
  { ac: 95, name: "Paramathi Velur", nameTa: "à®ªà®¾à®°à®®à®¤à¯à®¤à®¿ à®µà¯‡à®²à¯‚à®°à¯", district: "Namakkal", reserved: false },
  { ac: 96, name: "Tiruchengodu", nameTa: "à®¤à®¿à®°à¯à®šà¯à®šà¯†à®™à¯à®•à¯‹à®Ÿà¯", district: "Namakkal", reserved: false },
  // Erode District
  { ac: 97, name: "Kumarapalayam", nameTa: "à®•à¯à®®à®¾à®°à®ªà®¾à®³à¯ˆà®¯à®®à¯", district: "Erode", reserved: false },
  { ac: 98, name: "Erode (East)", nameTa: "à®ˆà®°à¯‹à®Ÿà¯ (à®•à®¿à®´à®•à¯à®•à¯)", district: "Erode", reserved: false },
  { ac: 99, name: "Erode (West)", nameTa: "à®ˆà®°à¯‹à®Ÿà¯ (à®®à¯‡à®±à¯à®•à¯)", district: "Erode", reserved: false },
  { ac: 100, name: "Modakkurichi", nameTa: "à®®à¯Šà®Ÿà®•à¯à®•à¯à®±à®¿à®šà¯à®šà®¿", district: "Erode", reserved: false },
  { ac: 101, name: "Dharapuram", nameTa: "à®¤à®¾à®°à®¾à®ªà¯à®°à®®à¯", district: "Tiruppur", reserved: "SC" },
  { ac: 102, name: "Kangayam", nameTa: "à®•à®™à¯à®•à®¯à®®à¯", district: "Tiruppur", reserved: false },
  { ac: 103, name: "Perundurai", nameTa: "à®ªà¯†à®°à¯à®¨à¯à®¤à¯à®±à¯ˆ", district: "Erode", reserved: false },
  { ac: 104, name: "Bhavani", nameTa: "à®ªà®µà®¾à®©à®¿", district: "Erode", reserved: false },
  { ac: 105, name: "Anthiyur", nameTa: "à®…à®¨à¯à®¤à®¿à®¯à¯‚à®°à¯", district: "Erode", reserved: false },
  { ac: 106, name: "Gobichettipalayam", nameTa: "à®•à¯‹à®ªà®¿à®šà¯†à®Ÿà¯à®Ÿà®¿à®ªà¯à®ªà®¾à®³à¯ˆà®¯à®®à¯", district: "Erode", reserved: false },
  // Nilgiris District
  { ac: 107, name: "Bhavanisagar", nameTa: "à®ªà®µà®¾à®©à®¿à®šà®¾à®•à®°à¯", district: "Nilgiris", reserved: "SC" },
  { ac: 108, name: "Udhagamandalam", nameTa: "à®‰à®¤à®•à®®à®£à¯à®Ÿà®²à®®à¯", district: "Nilgiris", reserved: false },
  { ac: 109, name: "Gudalur", nameTa: "à®•à¯à®Ÿà®²à¯‚à®°à¯", district: "Nilgiris", reserved: "SC" },
  { ac: 110, name: "Coonoor", nameTa: "à®•à¯‚à®©à¯‚à®°à¯", district: "Nilgiris", reserved: false },
  // Coimbatore District
  { ac: 111, name: "Mettupalayam", nameTa: "à®®à¯‡à®Ÿà¯à®Ÿà¯à®ªà¯à®ªà®¾à®³à¯ˆà®¯à®®à¯", district: "Coimbatore", reserved: false },
  { ac: 112, name: "Avanashi", nameTa: "à®…à®µà®¿à®¨à®¾à®šà®¿", district: "Tiruppur", reserved: "SC" },
  // Tiruppur District
  { ac: 113, name: "Tiruppur (North)", nameTa: "à®¤à®¿à®°à¯à®ªà¯à®ªà¯‚à®°à¯ (à®µà®Ÿà®•à¯à®•à¯)", district: "Tiruppur", reserved: false },
  { ac: 114, name: "Tiruppur (South)", nameTa: "à®¤à®¿à®°à¯à®ªà¯à®ªà¯‚à®°à¯ (à®¤à¯†à®±à¯à®•à¯)", district: "Tiruppur", reserved: false },
  { ac: 115, name: "Palladam", nameTa: "à®ªà®²à¯à®²à®Ÿà®®à¯", district: "Tiruppur", reserved: false },
  { ac: 116, name: "Sulur", nameTa: "à®šà¯‚à®²à¯‚à®°à¯", district: "Coimbatore", reserved: false },
  { ac: 117, name: "Kavundampalayam", nameTa: "à®•à®µà¯à®£à¯à®Ÿà®®à¯à®ªà®¾à®³à¯ˆà®¯à®®à¯", district: "Coimbatore", reserved: false },
  { ac: 118, name: "Coimbatore (North)", nameTa: "à®•à¯‹à®¯à®®à¯à®ªà¯à®¤à¯à®¤à¯‚à®°à¯ (à®µà®Ÿà®•à¯à®•à¯)", district: "Coimbatore", reserved: false },
  { ac: 119, name: "Thondamuthur", nameTa: "à®¤à¯Šà®£à¯à®Ÿà®®à¯à®¤à¯à®¤à¯‚à®°à¯", district: "Coimbatore", reserved: false },
  { ac: 120, name: "Coimbatore (South)", nameTa: "à®•à¯‹à®¯à®®à¯à®ªà¯à®¤à¯à®¤à¯‚à®°à¯ (à®¤à¯†à®±à¯à®•à¯)", district: "Coimbatore", reserved: false },
  { ac: 121, name: "Singanallur", nameTa: "à®šà®¿à®™à¯à®•à®¨à®²à¯à®²à¯‚à®°à¯", district: "Coimbatore", reserved: false },
  { ac: 122, name: "Kinathukadavu", nameTa: "à®•à®¿à®©à®¤à¯à®¤à¯à®•à¯à®•à®Ÿà®µà¯", district: "Coimbatore", reserved: false },
  { ac: 123, name: "Pollachi", nameTa: "à®ªà¯Šà®³à¯à®³à®¾à®šà¯à®šà®¿", district: "Coimbatore", reserved: false },
  { ac: 124, name: "Valparai", nameTa: "à®µà®¾à®²à¯à®ªà®¾à®±à¯ˆ", district: "Coimbatore", reserved: "SC" },
  // Tiruppur continued
  { ac: 125, name: "Udumalaipettai", nameTa: "à®‰à®Ÿà¯à®®à®²à¯ˆà®ªà¯à®ªà¯‡à®Ÿà¯à®Ÿà¯ˆ", district: "Tiruppur", reserved: false },
  { ac: 126, name: "Madathukulam", nameTa: "à®®à®Ÿà®¤à¯à®¤à¯à®•à¯à®•à¯à®³à®®à¯", district: "Tiruppur", reserved: false },
  // Dindigul District
  { ac: 127, name: "Palani", nameTa: "à®ªà®´à®©à®¿", district: "Dindigul", reserved: false },
  { ac: 128, name: "Oddanchatram", nameTa: "à®’à®Ÿà¯à®Ÿà®©à¯à®šà®¤à¯à®¤à®¿à®°à®®à¯", district: "Dindigul", reserved: false },
  { ac: 129, name: "Athoor", nameTa: "à®†à®¤à¯à®¤à¯‚à®°à¯", district: "Dindigul", reserved: false },
  { ac: 130, name: "Nilakottai", nameTa: "à®¨à®¿à®²à®•à¯à®•à¯‹à®Ÿà¯à®Ÿà¯ˆ", district: "Dindigul", reserved: "SC" },
  { ac: 131, name: "Natham", nameTa: "à®¨à®¾à®¤à¯à®¤à®®à¯", district: "Dindigul", reserved: false },
  { ac: 132, name: "Dindigul", nameTa: "à®¤à®¿à®£à¯à®Ÿà¯à®•à¯à®•à®²à¯", district: "Dindigul", reserved: false },
  // Karur District
  { ac: 133, name: "Vedasandur", nameTa: "à®µà¯‡à®Ÿà®šà®¨à¯à®¤à¯‚à®°à¯", district: "Dindigul", reserved: false },
  { ac: 134, name: "Aravakurichi", nameTa: "à®…à®°à®µà®•à¯à®•à¯à®±à®¿à®šà¯à®šà®¿", district: "Karur", reserved: false },
  { ac: 135, name: "Karur", nameTa: "à®•à®°à¯‚à®°à¯", district: "Karur", reserved: false },
  { ac: 136, name: "Krishnarayapuram", nameTa: "à®•à®¿à®°à¯à®·à¯à®£à®°à®¾à®¯à®ªà¯à®°à®®à¯", district: "Karur", reserved: "SC" },
  { ac: 137, name: "Kulithalai", nameTa: "à®•à¯à®³à®¿à®¤à¯à®¤à®²à¯ˆ", district: "Karur", reserved: false },
  // Tiruchirappalli District
  { ac: 138, name: "Manapaarai", nameTa: "à®®à®¾à®©à®¾à®ªà®¾à®±à¯ˆ", district: "Tiruchirappalli", reserved: false },
  { ac: 139, name: "Srirangam", nameTa: "à®¸à¯à®°à¯€à®°à®™à¯à®•à®®à¯", district: "Tiruchirappalli", reserved: false },
  { ac: 140, name: "Tiruchirappalli (West)", nameTa: "à®¤à®¿à®°à¯à®šà¯à®šà®¿à®°à®¾à®ªà¯à®ªà®³à¯à®³à®¿ (à®®à¯‡à®±à¯à®•à¯)", district: "Tiruchirappalli", reserved: false },
  { ac: 141, name: "Tiruchirappalli (East)", nameTa: "à®¤à®¿à®°à¯à®šà¯à®šà®¿à®°à®¾à®ªà¯à®ªà®³à¯à®³à®¿ (à®•à®¿à®´à®•à¯à®•à¯)", district: "Tiruchirappalli", reserved: false },
  { ac: 142, name: "Thiruverumbur", nameTa: "à®¤à®¿à®°à¯à®µà¯†à®±à¯à®®à¯à®ªà¯‚à®°à¯", district: "Tiruchirappalli", reserved: false },
  { ac: 143, name: "Lalgudi", nameTa: "à®²à®¾à®²à¯à®•à¯à®Ÿà®¿", district: "Tiruchirappalli", reserved: false },
  { ac: 144, name: "Manachanallur", nameTa: "à®®à®£à®šà¯à®šà®¨à®²à¯à®²à¯‚à®°à¯", district: "Tiruchirappalli", reserved: false },
  { ac: 145, name: "Musiri", nameTa: "à®®à¯à®šà®¿à®±à®¿", district: "Tiruchirappalli", reserved: false },
  { ac: 146, name: "Thuraiyur", nameTa: "à®¤à¯‚à®°à¯ˆà®¯à¯‚à®°à¯", district: "Tiruchirappalli", reserved: "SC" },
  // Perambalur District
  { ac: 147, name: "Perambalur", nameTa: "à®ªà¯†à®°à®®à¯à®ªà®²à¯‚à®°à¯", district: "Perambalur", reserved: "SC" },
  { ac: 148, name: "Kunnam", nameTa: "à®•à¯à®©à¯à®©à®®à¯", district: "Perambalur", reserved: false },
  // Ariyalur District
  { ac: 149, name: "Ariyalur", nameTa: "à®…à®°à®¿à®¯à®²à¯‚à®°à¯", district: "Ariyalur", reserved: false },
  { ac: 150, name: "Jayankondam", nameTa: "à®œà¯†à®¯à®™à¯à®•à¯Šà®£à¯à®Ÿà®®à¯", district: "Ariyalur", reserved: false },
  // Cuddalore District
  { ac: 151, name: "Tittakudi", nameTa: "à®¤à®¿à®Ÿà¯à®Ÿà®•à¯à®•à¯à®Ÿà®¿", district: "Cuddalore", reserved: "SC" },
  { ac: 152, name: "Virudhachalam", nameTa: "à®µà®¿à®°à¯à®¤à®¾à®šà¯à®šà®²à®®à¯", district: "Cuddalore", reserved: false },
  { ac: 153, name: "Neyveli", nameTa: "à®¨à¯†à®¯à¯à®µà¯‡à®²à®¿", district: "Cuddalore", reserved: false },
  { ac: 154, name: "Panruti", nameTa: "à®ªà®£à¯à®°à¯à®Ÿà¯à®Ÿà®¿", district: "Cuddalore", reserved: false },
  { ac: 155, name: "Cuddalore", nameTa: "à®•à®Ÿà®²à¯‚à®°à¯", district: "Cuddalore", reserved: false },
  { ac: 156, name: "Kurinjipadi", nameTa: "à®•à¯à®±à®¿à®žà¯à®šà®¿à®ªà¯à®ªà®¾à®Ÿà®¿", district: "Cuddalore", reserved: false },
  { ac: 157, name: "Bhuvanagiri", nameTa: "à®ªà¯à®µà®©à®•à®¿à®°à®¿", district: "Cuddalore", reserved: false },
  { ac: 158, name: "Chidambaram", nameTa: "à®šà®¿à®¤à®®à¯à®ªà®°à®®à¯", district: "Cuddalore", reserved: false },
  { ac: 159, name: "Kattumannarkoil", nameTa: "à®•à®Ÿà¯à®Ÿà¯à®®à®©à¯à®©à®¾à®°à¯à®•à¯‹à®µà®¿à®²à¯", district: "Cuddalore", reserved: "SC" },
  // Mayiladuthurai District
  { ac: 160, name: "Sirkazhi", nameTa: "à®šà¯€à®°à¯à®•à®¾à®´à®¿", district: "Mayiladuthurai", reserved: "SC" },
  { ac: 161, name: "Mayiladuturai", nameTa: "à®®à®¯à®¿à®²à®¾à®Ÿà¯à®¤à¯à®±à¯ˆ", district: "Mayiladuthurai", reserved: false },
  { ac: 162, name: "Poompuhar", nameTa: "à®ªà¯‚à®®à¯à®ªà¯à®•à®¾à®°à¯", district: "Mayiladuthurai", reserved: false },
  // Nagapattinam District
  { ac: 163, name: "Nagapattinam", nameTa: "à®¨à®¾à®•à®ªà¯à®ªà®Ÿà¯à®Ÿà®¿à®©à®®à¯", district: "Nagapattinam", reserved: false },
  { ac: 164, name: "Kilvelur", nameTa: "à®•à¯€à®´à¯à®µà¯‡à®²à¯‚à®°à¯", district: "Nagapattinam", reserved: "SC" },
  { ac: 165, name: "Vedaranyam", nameTa: "à®µà¯‡à®¤à®¾à®°à®£à¯à®¯à®®à¯", district: "Nagapattinam", reserved: false },
  // Thiruvarur District
  { ac: 166, name: "Thiruthuraipoondi", nameTa: "à®¤à®¿à®°à¯à®¤à¯à®¤à¯à®±à¯ˆà®ªà¯à®ªà¯‚à®£à¯à®Ÿà®¿", district: "Thiruvarur", reserved: "SC" },
  { ac: 167, name: "Mannargudi", nameTa: "à®®à®©à¯à®©à®¾à®°à¯à®•à¯à®Ÿà®¿", district: "Thiruvarur", reserved: false },
  { ac: 168, name: "Thiruvarur", nameTa: "à®¤à®¿à®°à¯à®µà®¾à®°à¯‚à®°à¯", district: "Thiruvarur", reserved: false },
  { ac: 169, name: "Nannilam", nameTa: "à®¨à®©à¯à®©à®¿à®²à®®à¯", district: "Thiruvarur", reserved: false },
  // Thanjavur District
  { ac: 170, name: "Thiruvidaimarudur", nameTa: "à®¤à®¿à®°à¯à®µà®¿à®Ÿà¯ˆà®®à®°à¯à®¤à¯‚à®°à¯", district: "Thanjavur", reserved: "SC" },
  { ac: 171, name: "Kumbakonam", nameTa: "à®•à¯à®®à¯à®ªà®•à¯‹à®£à®®à¯", district: "Thanjavur", reserved: false },
  { ac: 172, name: "Papanasam", nameTa: "à®ªà®¾à®ªà®¨à®¾à®šà®®à¯", district: "Thanjavur", reserved: false },
  { ac: 173, name: "Thiruvaiyaru", nameTa: "à®¤à®¿à®°à¯à®µà¯ˆà®¯à®¾à®±à¯", district: "Thanjavur", reserved: false },
  { ac: 174, name: "Thanjavur", nameTa: "à®¤à®žà¯à®šà®¾à®µà¯‚à®°à¯", district: "Thanjavur", reserved: false },
  { ac: 175, name: "Orathanadu", nameTa: "à®’à®°à®¤à¯à®¤à®¨à®¾à®Ÿà¯", district: "Thanjavur", reserved: false },
  { ac: 176, name: "Pattukkottai", nameTa: "à®ªà®Ÿà¯à®Ÿà¯à®•à¯à®•à¯‹à®Ÿà¯à®Ÿà¯ˆ", district: "Thanjavur", reserved: false },
  { ac: 177, name: "Peravurani", nameTa: "à®ªà¯‡à®°à®¾à®µà¯‚à®°à®£à®¿", district: "Thanjavur", reserved: false },
  // Pudukkottai District
  { ac: 178, name: "Gandarvakottai", nameTa: "à®•à®¾à®¨à¯à®¤à®°à¯à®µà®•à¯à®•à¯‹à®Ÿà¯à®Ÿà¯ˆ", district: "Pudukkottai", reserved: "SC" },
  { ac: 179, name: "Viralimalai", nameTa: "à®µà®¿à®°à®¾à®²à®¿à®®à®²à¯ˆ", district: "Pudukkottai", reserved: false },
  { ac: 180, name: "Pudukkottai", nameTa: "à®ªà¯à®¤à¯à®•à¯à®•à¯‹à®Ÿà¯à®Ÿà¯ˆ", district: "Pudukkottai", reserved: false },
  { ac: 181, name: "Thirumayam", nameTa: "à®¤à®¿à®°à¯à®®à®¯à®®à¯", district: "Pudukkottai", reserved: false },
  { ac: 182, name: "Alangudi", nameTa: "à®†à®²à®™à¯à®•à¯à®Ÿà®¿", district: "Pudukkottai", reserved: false },
  { ac: 183, name: "Aranthangi", nameTa: "à®…à®°à®¨à¯à®¤à®¾à®™à¯à®•à®¿", district: "Pudukkottai", reserved: false },
  { ac: 184, name: "Manamelkudi", nameTa: "à®®à®£à®®à¯‡à®²à¯à®•à¯à®Ÿà®¿", district: "Pudukkottai", reserved: "SC" },
  // Sivaganga District
  { ac: 185, name: "Karaikudi", nameTa: "à®•à®¾à®°à¯ˆà®•à¯à®•à¯à®Ÿà®¿", district: "Sivaganga", reserved: false },
  { ac: 186, name: "Maravamangalam", nameTa: "à®®à®±à®µà®®à®™à¯à®•à®²à®®à¯", district: "Sivaganga", reserved: false },
  { ac: 187, name: "Sivaganga", nameTa: "à®šà®¿à®µà®•à®™à¯à®•à¯ˆ", district: "Sivaganga", reserved: false },
  { ac: 188, name: "Manamadurai", nameTa: "à®®à®¾à®©à®¾à®®à®¤à¯à®°à¯ˆ", district: "Sivaganga", reserved: "SC" },
  { ac: 189, name: "Tiruppuvanam", nameTa: "à®¤à®¿à®°à¯à®ªà¯à®ªà¯à®µà®©à®®à¯", district: "Sivaganga", reserved: false },
  // Madurai District
  { ac: 190, name: "Melur", nameTa: "à®®à¯‡à®²à¯‚à®°à¯", district: "Madurai", reserved: false },
  { ac: 191, name: "Madurai East", nameTa: "à®®à®¤à¯à®°à¯ˆ à®•à®¿à®´à®•à¯à®•à¯", district: "Madurai", reserved: false },
  { ac: 192, name: "Sholavandan", nameTa: "à®šà¯‹à®´à®µà®¨à¯à®¤à®¾à®©à¯", district: "Madurai", reserved: "SC" },
  { ac: 193, name: "Madurai North", nameTa: "à®®à®¤à¯à®°à¯ˆ à®µà®Ÿà®•à¯à®•à¯", district: "Madurai", reserved: false },
  { ac: 194, name: "Madurai South", nameTa: "à®®à®¤à¯à®°à¯ˆ à®¤à¯†à®±à¯à®•à¯", district: "Madurai", reserved: false },
  { ac: 195, name: "Madurai Central", nameTa: "à®®à®¤à¯à®°à¯ˆ à®®à®¤à¯à®¤à®¿à®¯", district: "Madurai", reserved: false },
  { ac: 196, name: "Madurai West", nameTa: "à®®à®¤à¯à®°à¯ˆ à®®à¯‡à®±à¯à®•à¯", district: "Madurai", reserved: false },
  { ac: 197, name: "Thirparappu", nameTa: "à®¤à®¿à®°à¯à®ªà¯à®ªà®°à®ªà¯à®ªà¯", district: "Madurai", reserved: "SC" },
  { ac: 198, name: "Andipatti", nameTa: "à®…à®£à¯à®Ÿà®¿à®ªà¯à®ªà®Ÿà¯à®Ÿà®¿", district: "Madurai", reserved: false },
  // Theni District
  { ac: 199, name: "Theni", nameTa: "à®¤à¯‡à®©à®¿", district: "Theni", reserved: false },
  { ac: 200, name: "Periyakulam", nameTa: "à®ªà¯†à®°à®¿à®¯à®•à¯à®³à®®à¯", district: "Theni", reserved: false },
  { ac: 201, name: "Bodinayakanur", nameTa: "à®ªà¯‹à®Ÿà®¿à®¨à®¾à®¯à®•à¯à®•à®©à¯‚à®°à¯", district: "Theni", reserved: false },
  { ac: 202, name: "Cumbum", nameTa: "à®•à®®à¯à®ªà®®à¯", district: "Theni", reserved: false },
  // Virudhunagar District
  { ac: 203, name: "Rajapalayam", nameTa: "à®‡à®°à®¾à®œà®ªà®¾à®³à¯ˆà®¯à®®à¯", district: "Virudhunagar", reserved: false },
  { ac: 204, name: "Srivilliputhur", nameTa: "à®¸à¯à®°à¯€à®µà®¿à®²à¯à®²à®¿à®ªà¯à®¤à¯à®¤à¯‚à®°à¯", district: "Virudhunagar", reserved: "SC" },
  { ac: 205, name: "Sattur", nameTa: "à®šà®¾à®¤à¯à®¤à¯‚à®°à¯", district: "Virudhunagar", reserved: false },
  { ac: 206, name: "Sivakasi", nameTa: "à®šà®¿à®µà®•à®¾à®šà®¿", district: "Virudhunagar", reserved: false },
  { ac: 207, name: "Virudhunagar", nameTa: "à®µà®¿à®°à¯à®¤à¯à®¨à®•à®°à¯", district: "Virudhunagar", reserved: false },
  { ac: 208, name: "Aruppukkottai", nameTa: "à®…à®°à¯à®ªà¯à®ªà¯à®•à¯à®•à¯‹à®Ÿà¯à®Ÿà¯ˆ", district: "Virudhunagar", reserved: "SC" },
  { ac: 209, name: "Tiruchuli", nameTa: "à®¤à®¿à®°à¯à®šà¯à®šà¯à®´à®¿", district: "Virudhunagar", reserved: false },
  // Ramanathapuram District
  { ac: 210, name: "Paramakudi", nameTa: "à®ªà®°à®®à®•à¯à®•à¯à®Ÿà®¿", district: "Ramanathapuram", reserved: "SC" },
  { ac: 211, name: "Tiruvadanai", nameTa: "à®¤à®¿à®°à¯à®µà®¾à®Ÿà®¾à®©à¯ˆ", district: "Ramanathapuram", reserved: false },
  { ac: 212, name: "Ramanathapuram", nameTa: "à®‡à®°à®¾à®®à®¨à®¾à®¤à®ªà¯à®°à®®à¯", district: "Ramanathapuram", reserved: false },
  { ac: 213, name: "Mudhukulathur", nameTa: "à®®à¯à®¤à¯à®•à¯à®•à¯à®³à®¤à¯à®¤à¯‚à®°à¯", district: "Ramanathapuram", reserved: false },
  // Thoothukudi District
  { ac: 214, name: "Vilathikulam", nameTa: "à®µà®¿à®³à®¾à®¤à¯à®¤à®¿à®•à¯à®³à®®à¯", district: "Thoothukudi", reserved: false },
  { ac: 215, name: "Thoothukudi", nameTa: "à®¤à¯‚à®¤à¯à®¤à¯à®•à¯à®•à¯à®Ÿà®¿", district: "Thoothukudi", reserved: false },
  { ac: 216, name: "Tiruchendur", nameTa: "à®¤à®¿à®°à¯à®šà¯à®šà¯†à®¨à¯à®¤à¯‚à®°à¯", district: "Thoothukudi", reserved: false },
  { ac: 217, name: "Srivaikuntam", nameTa: "à®¸à¯à®°à¯€à®µà¯ˆà®•à¯à®£à¯à®Ÿà®®à¯", district: "Thoothukudi", reserved: "SC" },
  { ac: 218, name: "Ottapidaram", nameTa: "à®’à®Ÿà¯à®Ÿà®ªà¯à®ªà®¿à®Ÿà®¾à®°à®®à¯", district: "Thoothukudi", reserved: false },
  { ac: 219, name: "Kovilpatti", nameTa: "à®•à¯‹à®µà®¿à®²à¯à®ªà®Ÿà¯à®Ÿà®¿", district: "Thoothukudi", reserved: "SC" },
  // Tirunelveli District
  { ac: 220, name: "Sankarankovil", nameTa: "à®šà®™à¯à®•à®°à®©à¯à®•à¯‹à®µà®¿à®²à¯", district: "Tirunelveli", reserved: false },
  { ac: 221, name: "Vasudevanallur", nameTa: "à®µà®¾à®šà¯à®¤à¯‡à®µà®¨à®²à¯à®²à¯‚à®°à¯", district: "Tirunelveli", reserved: "SC" },
  { ac: 222, name: "Kadayanallur", nameTa: "à®•à®Ÿà¯ˆà®¯à®¨à®²à¯à®²à¯‚à®°à¯", district: "Tirunelveli", reserved: false },
  { ac: 223, name: "Tenkasi", nameTa: "à®¤à¯†à®©à¯à®•à®¾à®šà®¿", district: "Tenkasi", reserved: false },
  { ac: 224, name: "Alangulam", nameTa: "à®†à®²à®™à¯à®•à¯à®³à®®à¯", district: "Tirunelveli", reserved: false },
  { ac: 225, name: "Tirunelveli", nameTa: "à®¤à®¿à®°à¯à®¨à¯†à®²à¯à®µà¯‡à®²à®¿", district: "Tirunelveli", reserved: false },
  { ac: 226, name: "Palayamkottai", nameTa: "à®ªà®¾à®³à¯ˆà®¯à®™à¯à®•à¯‹à®Ÿà¯à®Ÿà¯ˆ", district: "Tirunelveli", reserved: false },
  { ac: 227, name: "Nanguneri", nameTa: "à®¨à®¾à®™à¯à®•à¯à®¨à¯‡à®°à®¿", district: "Tirunelveli", reserved: "SC" },
  { ac: 228, name: "Radhapuram", nameTa: "à®‡à®°à®¾à®¤à®¾à®ªà¯à®°à®®à¯", district: "Tirunelveli", reserved: false },
  // Kanniyakumari District
  { ac: 229, name: "Srivaikuntam", nameTa: "à®¸à¯à®°à¯€à®µà¯ˆà®•à¯à®£à¯à®Ÿà®®à¯", district: "Kanniyakumari", reserved: false },
  { ac: 230, name: "Killiyoor", nameTa: "à®•à®¿à®³à¯à®³à®¿à®¯à¯‚à®°à¯", district: "Kanniyakumari", reserved: false },
  { ac: 231, name: "Nagercoil", nameTa: "à®¨à®¾à®•à®°à¯à®•à¯‹à®µà®¿à®²à¯", district: "Kanniyakumari", reserved: false },
  { ac: 232, name: "Colachel", nameTa: "à®•à¯‹à®²à®šà¯à®šà®²à¯", district: "Kanniyakumari", reserved: "SC" },
  { ac: 233, name: "Padmanabhapuram", nameTa: "à®ªà®¤à¯à®®à®©à®¾à®ªà®ªà¯à®°à®®à¯", district: "Kanniyakumari", reserved: false },
  { ac: 234, name: "Vilavancode", nameTa: "à®µà®¿à®³à®µà®™à¯à®•à¯‹à®Ÿà¯", district: "Kanniyakumari", reserved: false }
];

const PARTY_COLORS = {
  "DMK": "#DC2626", "AIADMK": "#16A34A", "TVK": "#D97706", "BJP": "#EA580C",
  "INC": "#2563EB", "NTK": "#7C3AED", "PMK": "#0D9488", "DMDK": "#EC4899",
  "VCK": "#06B6D4", "CPI": "#DC2626", "CPI(M)": "#B91C1C", "MDMK": "#9333EA",
  "IND": "#6B7280", "OTH": "#6B7280",
};

const ALLIANCES = {
  "SPA (DMK+)": { color: "#EF4444", parties: ["DMK", "INC", "CPI", "CPI(M)", "VCK", "MDMK", "MMK", "KMDK", "MNM"] },
  "AIADMK+": { color: "#22C55E", parties: ["AIADMK", "BJP", "PMK", "AMMK"] },
  "TVK": { color: "#F59E0B", parties: ["TVK"] },
  "NTK": { color: "#8B5CF6", parties: ["NTK"] },
  "Others": { color: "#6B7280", parties: [] }
};

const VIP_AC = [13, 86, 141, 193];

const TRANSLATIONS = {
  en: {
    title: "Tamil Nadu Election Results 2026", subtitle: "Live Counting â€” May 4, 2026",
    seats: "Seats", majority: "Majority", won: "Won", leading: "Leading", trailing: "Trailing",
    awaited: "Awaited", candidate: "Candidate", party: "Party", votes: "Votes", margin: "Margin",
    status: "Status", constituency: "Constituency", district: "District", search: "Search constituency...",
    filterDistrict: "All Districts", filterStatus: "All Status", filterParty: "All Parties",
    lastUpdated: "Last updated", liveRefresh: "Live", refreshNow: "Refresh Now", nextRefresh: "Next refresh in",
    tableView: "Table", cardView: "Cards", expandAll: "Expand All", collapseAll: "Collapse All",
    totalSeats: "Total Seats: 234", majorityMark: "Majority: 118", countingInProgress: "Counting in Progress",
    resultsAwaited: "Results at 8:00 AM IST", evmVotes: "EVM Votes", postalVotes: "Postal Votes",
    totalVotes: "Total Votes", voteShare: "Vote %", round: "Round", reserved: "Reserved", general: "General",
    stats: "Election Statistics", totalValidVotes: "Total Valid Votes", leadMargin: "Lead Margin",
  },
  ta: {
    title: "à®¤à®®à®¿à®´à¯à®¨à®¾à®Ÿà¯ à®¤à¯‡à®°à¯à®¤à®²à¯ à®®à¯à®Ÿà®¿à®µà¯à®•à®³à¯ 2026", subtitle: "à®¨à¯‡à®°à®Ÿà®¿ à®Žà®£à¯à®£à®¿à®•à¯à®•à¯ˆ â€” à®®à¯‡ 4, 2026",
    seats: "à®‡à®Ÿà®™à¯à®•à®³à¯", majority: "à®ªà¯†à®°à¯à®®à¯à®ªà®¾à®©à¯à®®à¯ˆ", won: "à®µà¯†à®±à¯à®±à®¿", leading: "à®®à¯à®©à¯à®©à®£à®¿", trailing: "à®ªà®¿à®©à¯à®¤à®™à¯à®•à®¿",
    awaited: "à®•à®¾à®¤à¯à®¤à®¿à®°à¯à®ªà¯à®ªà¯", candidate: "à®µà¯‡à®Ÿà¯à®ªà®¾à®³à®°à¯", party: "à®•à®Ÿà¯à®šà®¿", votes: "à®µà®¾à®•à¯à®•à¯à®•à®³à¯", margin: "à®‡à®Ÿà¯ˆà®µà¯†à®³à®¿",
    status: "à®¨à®¿à®²à¯ˆ", constituency: "à®¤à¯Šà®•à¯à®¤à®¿", district: "à®®à®¾à®µà®Ÿà¯à®Ÿà®®à¯", search: "à®¤à¯Šà®•à¯à®¤à®¿ à®¤à¯‡à®Ÿà¯à®•...",
    filterDistrict: "à®…à®©à¯ˆà®¤à¯à®¤à¯ à®®à®¾à®µà®Ÿà¯à®Ÿà®™à¯à®•à®³à¯", filterStatus: "à®…à®©à¯ˆà®¤à¯à®¤à¯ à®¨à®¿à®²à¯ˆ", filterParty: "à®…à®©à¯ˆà®¤à¯à®¤à¯ à®•à®Ÿà¯à®šà®¿à®•à®³à¯",
    lastUpdated: "à®•à®Ÿà¯ˆà®šà®¿à®¯à®¾à®• à®ªà¯à®¤à¯à®ªà¯à®ªà®¿à®•à¯à®•à®ªà¯à®ªà®Ÿà¯à®Ÿà®¤à¯", liveRefresh: "à®¨à¯‡à®°à®Ÿà®¿", refreshNow: "à®‡à®ªà¯à®ªà¯‹à®¤à¯ à®ªà¯à®¤à¯à®ªà¯à®ªà®¿", nextRefresh: "à®…à®Ÿà¯à®¤à¯à®¤ à®ªà¯à®¤à¯à®ªà¯à®ªà®¿à®ªà¯à®ªà¯",
    tableView: "à®…à®Ÿà¯à®Ÿà®µà®£à¯ˆ", cardView: "à®…à®Ÿà¯à®Ÿà¯ˆà®•à®³à¯", expandAll: "à®…à®©à¯ˆà®¤à¯à®¤à¯ˆà®¯à¯à®®à¯ à®µà®¿à®°à®¿à®µà®¾à®•à¯à®•à¯", collapseAll: "à®…à®©à¯ˆà®¤à¯à®¤à¯ˆà®¯à¯à®®à¯ à®šà¯à®°à¯à®•à¯à®•à¯",
    totalSeats: "à®®à¯Šà®¤à¯à®¤ à®‡à®Ÿà®™à¯à®•à®³à¯: 234", majorityMark: "à®ªà¯†à®°à¯à®®à¯à®ªà®¾à®©à¯à®®à¯ˆ: 118", countingInProgress: "à®Žà®£à¯à®£à®¿à®•à¯à®•à¯ˆ à®¨à®Ÿà¯ˆà®ªà¯†à®±à¯à®•à®¿à®±à®¤à¯",
    resultsAwaited: "à®•à®¾à®²à¯ˆ 8 à®®à®£à®¿à®•à¯à®•à¯ à®®à¯à®Ÿà®¿à®µà¯à®•à®³à¯", evmVotes: "à®‡.à®µà®¾.à®‡ à®µà®¾à®•à¯à®•à¯à®•à®³à¯", postalVotes: "à®…à®žà¯à®šà®²à¯ à®µà®¾à®•à¯à®•à¯à®•à®³à¯",
    totalVotes: "à®®à¯Šà®¤à¯à®¤ à®µà®¾à®•à¯à®•à¯à®•à®³à¯", voteShare: "à®µà®¾à®•à¯à®•à¯ %", round: "à®šà¯à®±à¯à®±à¯", reserved: "à®‡à®Ÿ à®’à®¤à¯à®•à¯à®•à¯€à®Ÿà¯", general: "à®ªà¯Šà®¤à¯",
    stats: "à®¤à¯‡à®°à¯à®¤à®²à¯ à®ªà¯à®³à¯à®³à®¿à®µà®¿à®µà®°à®™à¯à®•à®³à¯", totalValidVotes: "à®®à¯Šà®¤à¯à®¤ à®šà¯†à®²à¯à®²à¯à®ªà®Ÿà®¿à®¯à®¾à®•à¯à®®à¯ à®µà®¾à®•à¯à®•à¯à®•à®³à¯", leadMargin: "à®®à¯à®©à¯à®©à®£à®¿ à®‡à®Ÿà¯ˆà®µà¯†à®³à®¿",
  }
};

function formatIndian(num) {
  if (!num) return '0';
  const n = num.toString();
  const lastThree = n.substring(n.length - 3);
  const otherNumbers = n.substring(0, n.length - 3);
  return otherNumbers !== '' ? otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree : lastThree;
}

const CORS_PROXIES = [
  "https://api.allorigins.win/get?url=",
  "https://corsproxy.io/?"
];

async function fetchWithProxy(url) {
  for (const proxy of CORS_PROXIES) {
    try {
      const res = await fetch(proxy + encodeURIComponent(url));
      if (!res.ok) continue;
      if (proxy.includes('allorigins')) {
        const data = await res.json();
        if (data.contents) return data.contents;
      } else {
        const text = await res.text();
        return text;
      }
    } catch {
      console.warn("Proxy failed", proxy);
    }
  }
  throw new Error("All proxies failed");
}

const DISTRICTS = [...new Set(CONSTITUENCIES.map(c => c.district))].sort();
const MAJOR_PARTIES = ["DMK", "AIADMK", "TVK", "BJP", "INC", "NTK", "PMK", "DMDK", "VCK", "CPI", "CPI(M)", "MDMK", "IND", "OTH"];

export default function App() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [countdown, setCountdown] = useState(90);
  const [autoRefresh] = useState(true);
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [partyFilter, setPartyFilter] = useState('');
  const [selectedAC, setSelectedAC] = useState(null);
  const [baseUrl, setBaseUrl] = useState(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [fetchError, setFetchError] = useState('');
  const [now, setNow] = useState(() => Date.now());

  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if ((e.key === 'r' || e.key === 'R') && document.activeElement?.tagName !== 'INPUT') {
        refreshData();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    fetchApiResults().then((ok) => {
      if (ok) return;
      detectBaseUrl().then((url) => {
        if (url) {
          setBaseUrl(url);
          fetchAllConstituencies(url);
        } else {
          setLoading(false);
        }
      });
    });
  }, []);

  useEffect(() => {
    let timer;
    if (autoRefresh && baseUrl) {
      timer = setInterval(() => {
        setNow(Date.now());
        setCountdown((c) => {
          if (c <= 1) {
            refreshData();
            return 90;
          }
          return c - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [autoRefresh, baseUrl]);

  async function fetchApiResults() {
    setLoading(true);
    setLoadingProgress(0);

    try {
      const response = await fetch('/api/results', { cache: 'no-store' });
      if (!response.ok) throw new Error(`API returned ${response.status}`);

      const payload = await response.json();
      if (!payload.ok || !payload.results || Object.keys(payload.results).length === 0) {
        throw new Error(payload.error || 'Live results are not available yet');
      }

      setResults(payload.results);
      setBaseUrl(payload.baseUrl);
      setLastUpdated(payload.updatedAt ? new Date(payload.updatedAt) : new Date());
      setLoadingProgress(234);
      setFetchError('');
      setLoading(false);
      return true;
    } catch (error) {
      setFetchError(error.message || 'Unable to load live results');
      setLoading(false);
      return false;
    }
  }

  async function detectBaseUrl() {
    const candidates = [
      "https://results.eci.gov.in/AcResultGenMay2026/",
      "https://results.eci.gov.in/AcResultsMay2026/",
      "https://results.eci.gov.in/ResultAcGenMay2026/",
      "https://results.eci.gov.in/AcResultGen2026/",
    ];
    for (const base of candidates) {
      try {
        const testUrl = base + "ConstituencywiseS221.htm";
        const html = await fetchWithProxy(testUrl);
        if (html && (html.includes("Constituency") || html.includes("Status"))) return base;
      } catch {
        continue;
      }
    }
    return null;
  }

  async function fetchAllConstituencies(url) {
    setLoading(true);
    setFetchError('');
    setLoadingProgress(0);
    const BATCH_SIZE = 15;
    const newResults = { ...results };

    for (let i = 1; i <= 234; i += BATCH_SIZE) {
      const batch = [];
      for (let j = i; j < Math.min(i + BATCH_SIZE, 235); j++) {
        batch.push(fetchConstituency(url, j));
      }
      const batchResults = await Promise.allSettled(batch);
      batchResults.forEach((res, idx) => {
        if (res.status === 'fulfilled' && res.value) newResults[i + idx] = res.value;
      });
      setResults({ ...newResults });
      setLoadingProgress(Math.min(234, i + BATCH_SIZE));
    }
    setLastUpdated(new Date());
    setLoading(false);
  }

  async function fetchConstituency(url, ac) {
    try {
      const targetUrl = `${url}ConstituencywiseS22${ac}.htm`;
      const html = await fetchWithProxy(targetUrl);
      return parseConstituencyHtml(html, ac);
    } catch {
      return null;
    }
  }

  function parseConstituencyHtml(html, acNumber) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const candidates = [];
    const rows = doc.querySelectorAll('table tr');
    rows.forEach(row => {
      const cells = row.querySelectorAll('td');
      if (cells.length >= 5) {
        const candidate = {
          name: cells[0]?.textContent?.trim(),
          party: cells[1]?.textContent?.trim(),
          evmVotes: parseInt(cells[2]?.textContent?.replace(/,/g, '') || '0', 10),
          postalVotes: parseInt(cells[3]?.textContent?.replace(/,/g, '') || '0', 10),
          totalVotes: parseInt(cells[4]?.textContent?.replace(/,/g, '') || '0', 10),
          status: cells[5]?.textContent?.trim() || '',
        };
        if (candidate.name && candidate.party && candidate.name.toLowerCase() !== 'total') candidates.push(candidate);
      }
    });

    candidates.sort((a, b) => b.totalVotes - a.totalVotes);
    const leader = candidates[0];
    const runnerUp = candidates[1];
    const margin = leader && runnerUp ? leader.totalVotes - runnerUp.totalVotes : 0;

    let status = 'AWAITED';
    if (leader) {
      if (html.toLowerCase().includes('result declared') || leader.status.toLowerCase().includes('won')) status = 'WON';
      else if (leader.totalVotes > 0) status = 'LEADING';
    }

    return { acNumber, candidates, leader, runnerUp, margin, status };
  }

  function refreshData() {
    setCountdown(90);
    fetchApiResults().then((ok) => {
      if (ok) return;
      if (baseUrl) {
        fetchAllConstituencies(baseUrl);
        return;
      }
      setLoading(true);
      detectBaseUrl().then((url) => {
        if (url) {
          setBaseUrl(url);
          fetchAllConstituencies(url);
        } else {
          setLoading(false);
        }
      });
    });
  }

  const data = useMemo(() => {
    return CONSTITUENCIES.map(c => {
      const res = results[c.ac] || { status: 'AWAITED', candidates: [], margin: 0 };
      return { ...c, ...res };
    });
  }, [results]);

  const getPartyColor = (partyName) => {
    if (!partyName) return '#6B7280';
    for (const [key, color] of Object.entries(PARTY_COLORS)) {
      if (partyName.includes(key)) return color;
    }
    return '#6B7280';
  };

  const partyTally = useMemo(() => {
    const tally = {};
    data.forEach(c => {
      if ((c.status === 'WON' || c.status === 'LEADING') && c.leader) {
        let p = c.leader.party;
        let groupParty = 'OTH';
        if (p.includes('DMK')) groupParty = 'DMK';
        else if (p.includes('AIADMK')) groupParty = 'AIADMK';
        else if (p.includes('TVK')) groupParty = 'TVK';
        else if (p.includes('BJP')) groupParty = 'BJP';
        else if (p.includes('INC')) groupParty = 'INC';
        else if (p.includes('NTK')) groupParty = 'NTK';
        else if (p.includes('PMK')) groupParty = 'PMK';
        else if (p.includes('VCK')) groupParty = 'VCK';
        else if (p.includes('CPI')) groupParty = p;

        if (!tally[groupParty]) tally[groupParty] = { won: 0, leading: 0, total: 0 };
        if (c.status === 'WON') tally[groupParty].won++;
        else tally[groupParty].leading++;
        tally[groupParty].total++;
      }
    });
    return Object.entries(tally)
      .map(([party, counts]) => ({ party, count: counts.total, won: counts.won, leading: counts.leading, color: getPartyColor(party) }))
      .sort((a, b) => b.count - a.count);
  }, [data]);

  const allianceStats = useMemo(() => {
    const stats = {};
    Object.keys(ALLIANCES).forEach(name => {
      stats[name] = { total: 0, won: 0, leading: 0 };
    });
    data.forEach(c => {
      if (!c.leader || (c.status !== 'WON' && c.status !== 'LEADING')) return;
      const match = Object.entries(ALLIANCES).find(([, info]) => info.parties.some(p => c.leader.party.includes(p)));
      if (!match) return;
      const [name] = match;
      stats[name].total++;
      if (c.status === 'WON') stats[name].won++;
      else stats[name].leading++;
    });
    return stats;
  }, [data]);

  const filteredData = useMemo(() => {
    return data.filter(c => {
      const q = searchQuery.toLowerCase();
      const matchSearch = c.name.toLowerCase().includes(q) ||
        c.nameTa.includes(searchQuery) ||
        (c.leader && c.leader.name.toLowerCase().includes(q));
      const matchDist = districtFilter ? c.district === districtFilter : true;
      const matchStatus = statusFilter ? c.status === statusFilter : true;
      const matchParty = partyFilter ? (c.leader && c.leader.party.includes(partyFilter)) : true;
      return matchSearch && matchDist && matchStatus && matchParty;
    });
  }, [data, searchQuery, districtFilter, statusFilter, partyFilter]);

  const totalDeclared = data.filter(c => c.status === 'WON' || c.status === 'LEADING').length;
  const awaitedCount = Math.max(0, 234 - totalDeclared);
  const secondsAgo = lastUpdated ? Math.max(0, Math.floor((now - lastUpdated.getTime()) / 1000)) : 0;
  const tickerItems = data.filter(c => (c.status === 'WON' || c.status === 'LEADING') && c.leader).slice(0, 20);
  const hasAnyData = data.some(c => c.candidates?.length > 0);
  const highestMargin = [...data].filter(c => c.margin > 0).sort((a, b) => b.margin - a.margin)[0];
  const closestMargin = [...data].filter(c => c.margin > 0).sort((a, b) => a.margin - b.margin)[0];

  const statusClass = (status) => ({
    WON: 'badge-won',
    LEADING: 'badge-leading',
    TRAILING: 'badge-trailing',
    AWAITED: 'badge-awaited',
  }[status] || 'badge-awaited');

  const renderAllianceCard = (name, label, color) => {
    const item = allianceStats[name] || { total: 0, won: 0, leading: 0 };
    return (
      <div className="alliance-card">
        <div className="absolute top-0 left-0 right-0 h-1 rounded-t-[14px]" style={{ backgroundColor: color }} />
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">{label}</p>
            <p className="text-4xl sm:text-5xl font-black text-slate-900 tabular-nums leading-none">{item.total}</p>
            <p className="text-xs text-slate-500 mt-1">
              <span className="font-semibold text-emerald-600">{item.won} Won</span>
              <span className="text-slate-300 mx-1">+</span>
              <span className="font-semibold text-blue-600">{item.leading} Leading</span>
            </p>
          </div>
          {item.total >= 118 && (
            <span className="inline-block bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-lg border border-emerald-200">MAJORITY</span>
          )}
        </div>
        <div className="mt-3 vote-bar-bg">
          <div className="vote-bar-fill" style={{ width: `${Math.min((item.total / 234) * 100, 100)}%`, backgroundColor: color }} />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-slate-400">0</span>
          <span className="text-[10px] text-slate-500 font-medium">Majority: 118</span>
          <span className="text-[10px] text-slate-400">234</span>
        </div>
      </div>
    );
  };

  const renderLoadingSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex justify-between">
            <div className="shimmer h-4 w-24 rounded-md" />
            <div className="shimmer h-4 w-12 rounded-full" />
          </div>
          <div className="shimmer h-3 w-32 rounded-md" />
          <div className="shimmer h-8 w-full rounded-lg" />
          <div className="shimmer h-3 w-20 rounded-md" />
        </div>
      ))}
    </div>
  );

  const renderCards = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      {filteredData.map(item => {
        const isVip = VIP_AC.includes(item.ac);
        const partyColor = getPartyColor(item.leader?.party);
        const runnerColor = getPartyColor(item.runnerUp?.party);
        const leaderPct = item.leader?.totalVotes && item.runnerUp?.totalVotes
          ? Math.round((item.leader.totalVotes / (item.leader.totalVotes + item.runnerUp.totalVotes)) * 100)
          : item.leader ? 100 : 0;

        return (
          <div key={item.ac} className="result-card animate-fade-in" style={{ borderLeft: `4px solid ${partyColor}` }} onClick={() => setSelectedAC(item)}>
            <div className="p-3 pb-2 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  {isVip && <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />}
                  <span className="text-[10px] text-slate-400 font-medium tabular-nums">#{item.ac}</span>
                  {item.reserved && <span className="text-[9px] bg-slate-100 text-slate-500 font-bold px-1 rounded">{item.reserved}</span>}
                </div>
                <h3 className="text-sm font-bold text-slate-800 leading-tight truncate mt-0.5">{lang === 'en' ? item.name : item.nameTa}</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">{item.district}</p>
              </div>
              <span className={`party-badge flex-shrink-0 ${statusClass(item.status)}`}>{t[item.status?.toLowerCase()] || t.awaited}</span>
            </div>

            <div className="px-3 pb-3 space-y-2">
              {item.leader ? (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: partyColor }} />
                      <span className="text-xs font-semibold text-slate-800 truncate">{item.leader.name}</span>
                      <span className="text-[10px] font-bold text-white px-1.5 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: partyColor }}>{item.leader.party}</span>
                    </div>
                    <span className="text-xs font-bold text-slate-800 tabular-nums ml-1 flex-shrink-0">{formatIndian(item.leader.totalVotes)}</span>
                  </div>
                  <div className="vote-bar-bg">
                    <div className="vote-bar-fill" style={{ width: `${leaderPct}%`, backgroundColor: partyColor }} />
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-400 italic py-2 text-center">{t.awaited}...</div>
              )}

              {item.runnerUp && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="w-2 h-2 rounded-full flex-shrink-0 opacity-60" style={{ backgroundColor: runnerColor }} />
                    <span className="text-[11px] text-slate-500 truncate">{item.runnerUp.name}</span>
                    <span className="text-[9px] text-slate-400 border border-slate-200 px-1 rounded flex-shrink-0">{item.runnerUp.party}</span>
                  </div>
                  <span className="text-[11px] text-slate-500 tabular-nums ml-1 flex-shrink-0">{formatIndian(item.runnerUp.totalVotes)}</span>
                </div>
              )}

              {item.margin > 0 && (
                <div className="pt-1 border-t border-slate-100 flex items-center justify-between text-[10px]">
                  <span className="text-slate-400 uppercase tracking-wide font-medium">{t.margin}</span>
                  <span className="font-bold text-slate-700 tabular-nums">+{formatIndian(item.margin)}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderTable = () => (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-10">#</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{t.constituency}</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider hide-mobile">{t.district}</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{t.candidate}</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{t.party}</th>
              <th className="text-right px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider hide-mobile">{t.votes}</th>
              <th className="text-right px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider hide-mobile">{t.margin}</th>
              <th className="text-center px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{t.status}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredData.map((item, idx) => {
              const partyColor = getPartyColor(item.leader?.party);
              return (
                <tr key={item.ac} className={`result-row cursor-pointer ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`} onClick={() => setSelectedAC(item)}>
                  <td className="px-4 py-3 text-slate-400 text-xs tabular-nums font-medium">{item.ac}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {VIP_AC.includes(item.ac) && <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />}
                      <span className="font-semibold text-slate-800 text-sm leading-tight">{lang === 'en' ? item.name : item.nameTa}</span>
                      {item.reserved && <span className="text-[9px] font-bold text-slate-400 bg-slate-100 px-1 rounded">{item.reserved}</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3 hide-mobile"><span className="text-xs text-slate-500">{item.district}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: partyColor }} />
                      <span className="text-sm text-slate-700 font-medium truncate max-w-[120px]">{item.leader?.name || '-'}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="party-badge text-white" style={{ backgroundColor: partyColor, opacity: 0.9 }}>{item.leader?.party || '-'}</span>
                  </td>
                  <td className="px-4 py-3 text-right hide-mobile">
                    <span className="text-sm font-semibold text-slate-800 tabular-nums">{item.leader?.totalVotes ? formatIndian(item.leader.totalVotes) : '-'}</span>
                  </td>
                  <td className="px-4 py-3 text-right hide-mobile">
                    <span className={`text-sm tabular-nums font-medium ${item.margin > 0 ? 'text-slate-700' : 'text-slate-400'}`}>{item.margin > 0 ? `+${formatIndian(item.margin)}` : '-'}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`party-badge ${statusClass(item.status)} text-[10px] font-bold uppercase`}>{t[item.status?.toLowerCase()] || t.awaited}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderModal = () => selectedAC && (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setSelectedAC(null); }}>
      <div className="modal-box">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-5 py-4 rounded-t-2xl flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium">#{selectedAC.ac}</span>
              {selectedAC.reserved && <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-1.5 rounded">{selectedAC.reserved}</span>}
              {VIP_AC.includes(selectedAC.ac) && <span className="text-[10px] bg-amber-100 text-amber-700 font-bold px-1.5 rounded border border-amber-200">VIP SEAT</span>}
            </div>
            <h2 className="text-lg font-black text-slate-900 mt-0.5">{lang === 'en' ? selectedAC.name : selectedAC.nameTa}</h2>
            <p className="text-sm text-slate-500">{selectedAC.district} District</p>
          </div>
          <button onClick={() => setSelectedAC(null)} className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">{lang === 'en' ? 'All Candidates' : 'All Candidates'}</h3>
          {selectedAC.candidates?.length ? (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-3 py-2.5 text-[10px] font-semibold text-slate-500 uppercase">Candidate</th>
                    <th className="text-left px-3 py-2.5 text-[10px] font-semibold text-slate-500 uppercase">Party</th>
                    <th className="text-right px-3 py-2.5 text-[10px] font-semibold text-slate-500 uppercase">EVM</th>
                    <th className="text-right px-3 py-2.5 text-[10px] font-semibold text-slate-500 uppercase">Postal</th>
                    <th className="text-right px-3 py-2.5 text-[10px] font-semibold text-slate-500 uppercase">Total</th>
                    <th className="text-right px-3 py-2.5 text-[10px] font-semibold text-slate-500 uppercase">%</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedAC.candidates.map((c, i) => {
                    const pct = selectedAC.candidates[0]?.totalVotes ? ((c.totalVotes / selectedAC.candidates[0].totalVotes) * 100).toFixed(1) : '0';
                    const pc = getPartyColor(c.party);
                    return (
                      <tr key={i} className={i === 0 ? 'bg-blue-50/50' : 'bg-white'}>
                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: pc }} />
                            <span className={`text-sm ${i === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}`}>{c.name}</span>
                            {i === 0 && <span className="text-[9px] font-bold text-emerald-600 bg-emerald-100 px-1 rounded border border-emerald-200">{t.leading}</span>}
                          </div>
                        </td>
                        <td className="px-3 py-2.5"><span className="party-badge text-white text-[10px]" style={{ backgroundColor: pc }}>{c.party}</span></td>
                        <td className="px-3 py-2.5 text-right text-xs tabular-nums text-slate-700 font-medium">{formatIndian(c.evmVotes)}</td>
                        <td className="px-3 py-2.5 text-right text-xs tabular-nums text-slate-600">{formatIndian(c.postalVotes)}</td>
                        <td className="px-3 py-2.5 text-right"><span className={`text-sm tabular-nums font-semibold ${i === 0 ? 'text-slate-900' : 'text-slate-600'}`}>{formatIndian(c.totalVotes)}</span></td>
                        <td className="px-3 py-2.5 text-right text-xs tabular-nums text-slate-500">{pct}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="h-36 flex items-center justify-center text-sm text-slate-400">{t.awaited}</div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex gap-[2px] h-8 flex-shrink-0">
              <div className="w-[4px] rounded-full bg-[#FF9933]" />
              <div className="w-[4px] rounded-full bg-white border border-slate-200" />
              <div className="w-[4px] rounded-full bg-[#138808]" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold text-[#1E3A8A] leading-tight truncate">{lang === 'en' ? 'Tamil Nadu Election Results 2026' : t.title}</h1>
              <p className="text-[10px] sm:text-xs text-slate-500 leading-tight">{lang === 'en' ? 'May 4, 2026 Official ECI Data' : t.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-emerald-700">LIVE</span>
            </div>
            <span className="hidden sm:block text-xs text-slate-400 tabular-nums">{lastUpdated ? `Updated ${secondsAgo}s ago` : 'Waiting...'}</span>
            <button onClick={() => setLang(lang === 'en' ? 'ta' : 'en')} className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors">
              {lang === 'en' ? 'à®¤à®®à®¿à®´à¯' : 'EN'}
            </button>
          </div>
        </div>
      </header>

      <div className="bg-[#1E3A8A] text-white h-8 flex items-center overflow-hidden relative">
        <div className="flex-shrink-0 bg-[#DC2626] h-full flex items-center px-3 z-10">
          <span className="text-xs font-bold tracking-wider uppercase">LIVE</span>
        </div>
        <div className="ticker-wrap flex-1 ml-2">
          <div className="ticker-content text-xs text-blue-100 font-medium">
            {(tickerItems.length ? tickerItems : data.slice(0, 20)).map((item, i) => (
              <span key={`${item.ac}-${i}`} className="mr-8">
                <span className="font-bold text-white">{lang === 'en' ? item.name : item.nameTa}</span>
                <span className="mx-1.5 opacity-50" />
                <span style={{ color: getPartyColor(item.leader?.party) || '#93C5FD' }}>{item.leader?.party || t.awaited}</span>
                <span className="mx-1 opacity-60">-</span>
                <span>{item.leader?.name || t.resultsAwaited}</span>
                {item.margin > 0 && <span className="ml-1 opacity-70 text-[10px]">(by {formatIndian(item.margin)})</span>}
                <span className="mx-6 opacity-30">|</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {loading && (
        <div className="fixed top-0 left-0 w-full h-1 z-50 bg-slate-200">
          <div className="h-full bg-[#2563EB] transition-all duration-300" style={{ width: `${(loadingProgress / 234) * 100}%` }} />
        </div>
      )}

      <main className="max-w-[1400px] mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
        <section className="bg-white rounded-2xl border border-slate-200 shadow-card p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">{lang === 'en' ? 'Seat Tally - 234 Constituencies' : t.totalSeats}</h2>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">{totalDeclared}</span>
              <span>{lang === 'en' ? 'declared' : t.leading}</span>
              <span className="text-slate-300">/</span>
              <span>234</span>
            </div>
          </div>
          <div className="relative h-10 sm:h-12 flex rounded-xl overflow-visible border border-slate-200 mt-6">
            <div className="flex w-full h-full rounded-xl overflow-hidden">
              {partyTally.map(({ party, count, color }) => (
                <div key={party} className="seat-segment flex items-center justify-center relative group" style={{ width: `${(count / 234) * 100}%`, backgroundColor: color, minWidth: count > 0 ? '2px' : '0' }} title={`${party}: ${count}`}>
                  {count >= 8 && <span className="text-white text-[10px] sm:text-xs font-bold drop-shadow">{count}</span>}
                </div>
              ))}
              <div className="flex-1 bg-slate-100 flex items-center justify-center" style={{ minWidth: awaitedCount > 0 ? '4px' : '0' }}>
                {awaitedCount > 20 && <span className="text-slate-400 text-[10px] sm:text-xs font-medium">{awaitedCount} {t.awaited}</span>}
              </div>
            </div>
            <div className="absolute top-0 bottom-0 w-[2px] bg-slate-900 z-10" style={{ left: `${(118 / 234) * 100}%` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">118</div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 sm:gap-3">
            {partyTally.filter(p => p.count > 0).map(({ party, won, leading, color }) => (
              <div key={party} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: color }} />
                <span className="text-xs font-semibold text-slate-700">{party}</span>
                <span className="text-xs text-slate-400">{won > 0 ? <><span className="font-bold text-slate-800">{won}</span>W</> : ''}{leading > 0 ? <> +<span className="font-bold text-slate-600">{leading}</span>L</> : ''}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {renderAllianceCard("SPA (DMK+)", "SPA Alliance DMK+", "#DC2626")}
          {renderAllianceCard("AIADMK+", "AIADMK Alliance", "#16A34A")}
          {renderAllianceCard("TVK", "TVK", "#D97706")}
          {renderAllianceCard("NTK", "NTK", "#7C3AED")}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch sm:items-center flex-wrap">
            <div className="relative flex-1 min-w-[180px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input ref={searchInputRef} type="text" placeholder={t.search} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2 sm:py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400 text-slate-800" />
            </div>
            <select value={districtFilter} onChange={e => setDistrictFilter(e.target.value)} className="py-2 sm:py-2.5 px-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 cursor-pointer">
              <option value="">{t.filterDistrict}</option>
              {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="py-2 sm:py-2.5 px-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 cursor-pointer">
              <option value="">{t.filterStatus}</option>
              <option value="WON">{t.won}</option>
              <option value="LEADING">{t.leading}</option>
              <option value="TRAILING">{t.trailing}</option>
              <option value="AWAITED">{t.awaited}</option>
            </select>
            <select value={partyFilter} onChange={e => setPartyFilter(e.target.value)} className="py-2 sm:py-2.5 px-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 cursor-pointer">
              <option value="">{t.filterParty}</option>
              {MAJOR_PARTIES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <div className="flex rounded-xl border border-slate-200 overflow-hidden flex-shrink-0">
              <button onClick={() => setViewMode('table')} className={`px-3 py-2 text-xs font-semibold transition-colors ${viewMode === 'table' ? 'bg-[#1E3A8A] text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>{t.tableView}</button>
              <button onClick={() => setViewMode('card')} className={`px-3 py-2 text-xs font-semibold transition-colors ${viewMode === 'card' ? 'bg-[#1E3A8A] text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>{t.cardView}</button>
            </div>
            <button onClick={refreshData} disabled={loading} className="px-3 py-2 bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white text-xs font-semibold rounded-xl transition-colors disabled:opacity-50 flex items-center gap-1.5 flex-shrink-0">
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? '...' : t.refreshNow}
            </button>
          </div>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
            <p className="text-[11px] text-slate-500">{lang === 'en' ? `Showing ${filteredData.length} of 234 constituencies` : `${filteredData.length} / 234`}</p>
            <p className="text-[11px] text-slate-400 tabular-nums">{t.nextRefresh}: <span className="font-semibold text-slate-600">{countdown}s</span></p>
          </div>
        </div>

        {fetchError && !loading && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800">
            <span className="font-semibold">Live update delayed.</span>{' '}
            {lastUpdated
              ? `Showing the last successful update from ${lastUpdated.toLocaleTimeString()}.`
              : 'Waiting for the ECI feed to become available.'}
          </div>
        )}

        {!baseUrl && !loading && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-8 sm:p-12 text-center">
            <div className="w-16 h-16 bg-[#EFF6FF] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-100">
              <span className="text-3xl font-black text-[#1E3A8A]">TN</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1E3A8A] mb-2">{lang === 'en' ? 'Counting Begins at 8:00 AM IST' : t.resultsAwaited}</h2>
            <p className="text-slate-500 text-sm sm:text-base max-w-md mx-auto mb-6">{lang === 'en' ? 'The Election Commission of India will begin publishing live results on May 4, 2026. This dashboard will automatically load all 234 constituency results as they go live.' : t.resultsAwaited}</p>
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-1.5 max-h-48 overflow-hidden relative mt-6">
              {CONSTITUENCIES.map(c => (
                <div key={c.ac} className="bg-slate-100 rounded-lg h-8 flex items-center justify-center border border-slate-200">
                  <span className="text-[9px] text-slate-400 font-medium">{c.ac}</span>
                </div>
              ))}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none" />
            </div>
            <p className="text-xs text-slate-400 mt-3">All 234 constituencies ready - waiting for ECI data</p>
            <button onClick={refreshData} disabled={loading} className="mt-4 px-6 py-2.5 bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-50 flex items-center gap-2 mx-auto">
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              {lang === 'en' ? 'Check for Live Results' : t.refreshNow}
            </button>
          </div>
        )}

        {loading && !hasAnyData ? renderLoadingSkeleton() : (viewMode === 'table' ? renderTable() : renderCards())}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: lang === 'en' ? 'Total Declared' : t.totalSeats, value: totalDeclared, suffix: '/ 234', color: 'text-blue-700' },
            { label: lang === 'en' ? 'Highest Margin' : t.margin, value: highestMargin ? formatIndian(highestMargin.margin) : '-', suffix: highestMargin?.name || '', color: 'text-emerald-700' },
            { label: lang === 'en' ? 'Closest Contest' : t.margin, value: closestMargin ? formatIndian(closestMargin.margin) : '-', suffix: closestMargin?.name || '', color: 'text-red-600' },
            { label: lang === 'en' ? 'Voter Turnout' : 'Voter Turnout', value: '85.1%', suffix: 'Record High 2026', color: 'text-amber-700' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl border border-slate-200 shadow-card px-4 py-3">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1">{stat.label}</p>
              <p className={`text-xl sm:text-2xl font-black tabular-nums ${stat.color}`}>{stat.value}</p>
              <p className="text-[10px] text-slate-400 mt-0.5 truncate">{stat.suffix}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-6">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px] text-slate-400 text-center sm:text-left">
            Data sourced from <a href="https://results.eci.gov.in" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">results.eci.gov.in</a> Election Commission of India Tamil Nadu Assembly Elections 2026
          </p>
          <p className="text-[11px] text-slate-400">Auto-refreshes every 90 seconds Not affiliated with ECI</p>
        </div>
      </footer>

      {renderModal()}
    </div>
  );
}
