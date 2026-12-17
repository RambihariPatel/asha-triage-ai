import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../contexts/useLanguage';

const NotFound = () => {
  const { t } = useLanguage();

  return (
    <div className="not-found-page-wrapper">
      <div className="not-found-card">
        <div className="not-found-icon-circle">
          <AlertTriangle size={36} />
        </div>
        <h1 className="not-found-code">404</h1>
        <p className="not-found-subtitle">
          {t('Page not found', { hi: 'पेज नहीं मिला', te: 'పేజీ కనుగొనబడలేదు' })}
        </p>
        <p className="not-found-desc">
          {t('The clinical page or patient link you requested does not exist.', {
            hi: 'आप जिस पेज या लिंक को खोज रहे हैं वह उपलब्ध नहीं है।',
            te: 'మీరు అభ్యర్థించిన పేజీ లేదా లింక్ అందుబాటులో లేదు.'
          })}
        </p>
        <Link to="/" className="not-found-home-link btn-primary">
          <ArrowLeft size={16} />
          {t('Back to Dashboard', { hi: 'डैशबोर्ड पर वापस जाएं', te: 'డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి' })}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
