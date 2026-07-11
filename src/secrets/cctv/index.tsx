import SecretStub from '../../ui/SecretStub';
import type { SecretProps } from '../../scene/registry';

export default function CctvSecret(props: SecretProps) {
  return (
    <SecretStub
      {...props}
      title="The CCTV camera"
      blurb="No fights detected. Peshawar is calm today. (SafeWatch)"
    />
  );
}
