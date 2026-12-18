import { NotFound } from "../components/not-found";

// Catches every unknown link. It is built once as /404, and the host serves that page,
// with status 404, for any address it does not have. Because the browser then finds this
// same route, the page React builds matches the HTML it received, so there is no warning.
export default NotFound;
