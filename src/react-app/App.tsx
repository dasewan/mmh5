// src/App.tsx

import { useState } from "react";
import Navigation from "./components/Navigation";
import Home from "./components/Home";
import Product from "./components/Product";
import FAQ from "./components/FAQ";
import About from "./components/About";
import { LoanAgreement, PrivacyPolicy, TermsOfService } from "./components/LegalPages";
import "./App.css";

function App() {
	const [activePage, setActivePage] = useState("home");

	const renderPage = () => {
		switch (activePage) {
			case "home":
				return <div className="page active"><Home onPageChange={setActivePage} /></div>;
			case "product":
				return <div className="page active"><Product /></div>;
			case "faq":
				return <div className="page active"><FAQ /></div>;
			case "about":
				return <div className="page active"><About /></div>;
			case "loan-agreement":
				return <div className="page active"><LoanAgreement onPageChange={setActivePage} /></div>;
			case "privacy":
				return <div className="page active"><PrivacyPolicy onPageChange={setActivePage} /></div>;
			case "terms":
				return <div className="page active"><TermsOfService onPageChange={setActivePage} /></div>;
			default:
				return <div className="page active"><Home /></div>;
		}
	};

	// 判断是否为法律文档页面
	const isLegalPage = ['loan-agreement', 'privacy', 'terms'].includes(activePage);

	return (
		<>
			{!isLegalPage && <Navigation activePage={activePage} onPageChange={setActivePage} />}
			<main>
				{renderPage()}
			</main>
		</>
	);
}

export default App;
