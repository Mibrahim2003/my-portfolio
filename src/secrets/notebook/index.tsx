import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function NotebookSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="The notebook"
      blurb="Flips open to Outlier — the app being shipped."
    />
  );
}
