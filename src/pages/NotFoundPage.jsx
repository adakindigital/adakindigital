import React from 'react';
import PageHero from '../components/page/PageHero';
import Button from '../components/shell/Button';

const NotFoundPage = () => (
  <PageHero title="Nothing here." intro="This page may have moved. Everything we do starts from the home page." mascot="peek">
    <Button to="/">Go to the home page</Button>
  </PageHero>
);

export default NotFoundPage;
