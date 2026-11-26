
import { Helmet } from 'react-helmet-async';

function Seo({ title, description }) {
  return (
    <Helmet>
      <title>{title} | StayScape Hotels</title>
      <meta name="description" content={description} />
    </Helmet>
  );
}

export default Seo;
