import {
  Button,
  Card,
  Input,
  Label,
  Switch,
  TextField,
} from '@khulnasoft/react';
import { useState } from 'react';

export const App = () => {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <main className="min-h-screen bg-background px-6 py-12 text-foreground">
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold">KhulnaSoft UI Playground</h1>
          <p className="text-sm text-muted">
            Live integration sandbox for @khulnasoft/react and
            @khulnasoft/styles.
          </p>
        </header>

        <Card className="p-6">
          <Card.Header>
            <Card.Title>Components</Card.Title>
            <Card.Description>
              Interactive smoke test of the workspace packages.
            </Card.Description>
          </Card.Header>
          <Card.Content className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-3">
              <Button onPress={() => setIsSelected((value) => !value)}>
                Toggle switch
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button isDisabled>Disabled</Button>
            </div>

            <Switch isSelected={isSelected} onChange={setIsSelected}>
              <Switch.Content>
                <Switch.Control>
                  <Switch.Thumb />
                </Switch.Control>
                Enable notifications
              </Switch.Content>
            </Switch>

            <TextField name="name">
              <Label>Your name</Label>
              <Input placeholder="Ada Lovelace" />
            </TextField>
          </Card.Content>
        </Card>
      </div>
    </main>
  );
};
