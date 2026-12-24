'use client';

import { Button, Modal } from '@khulnasoft/react';

export function Basic() {
  return (
    <Modal>
      <Button variant="secondary">Open modal</Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Confirm your changes</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>
                You have unsaved changes. Do you want to save them before
                closing?
              </p>
            </Modal.Body>
            <Modal.Footer>
              <Button className="w-full" slot="close" variant="tertiary">
                Discard
              </Button>
              <Button className="w-full" slot="close">
                Save changes
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
