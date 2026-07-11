import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function MovieShelfSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="The hidden shelf"
      blurb="Favorite films as pixel posters, and why each one matters."
    />
  );
}
