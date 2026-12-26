import { EmptyState } from '../components/EmptyState';
import { Header } from '../components/Header';
import { Page } from '../components/Page';

export default function NotFound() {
  return (
    <Page tone="light" title="Page not found" header={<Header tone="light" title="Not Found" />}>
      <EmptyState icon="search_off" title="This page isn’t in our studio" text="The link may be old or mistyped." to="/" action="Back to Home" />
    </Page>
  );
}
