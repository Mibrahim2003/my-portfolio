import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function ChessSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="Rooftop chess"
      blurb="A real daily puzzle. Solve it and something slides open."
    />
  );
}
