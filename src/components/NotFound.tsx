import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ErrorPage } from 'kalki-ui';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return <ErrorPage variant="404" onGoBack={() => navigate(-1)} onBackToHome={() => navigate('/')} />;
};

export default NotFound;
