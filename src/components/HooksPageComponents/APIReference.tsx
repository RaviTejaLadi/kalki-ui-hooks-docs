import { Badge, Table, TableBody, TableCell, TableHead, TableRow } from 'kalki-ui';
import { Braces } from 'lucide-react';
import type { HookAPI } from '@/types/HookAPI';
import SectionTitle from './SectionTitle';

interface APIReferenceProps {
  api?: HookAPI;
}

const APIReference = ({ api }: APIReferenceProps) => {
  if (!api) return null;

  return (
    <section className="docs-card space-y-6 rounded-xl p-5 sm:p-6">
      <SectionTitle icon={Braces}>API Reference</SectionTitle>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Parameters</h3>
        {api.parameters.length === 0 ? (
          <p className="text-sm text-muted-foreground">This hook takes no parameters.</p>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell isHeader>Name</TableCell>
                <TableCell isHeader>Required</TableCell>
                <TableCell isHeader>Type</TableCell>
                <TableCell isHeader>Default</TableCell>
                <TableCell isHeader>Description</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {api.parameters.map((param) => (
                <TableRow key={param.name}>
                  <TableCell className="font-mono font-medium">{param.name}</TableCell>
                  <TableCell>
                    <Badge variant={param.required ? 'danger' : 'light'} size="sm" className="m-0">
                      {param.required ? 'required' : 'optional'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <code className="rounded-md bg-primary/10 px-1.5 py-0.5 font-mono text-[11px] text-primary">
                      {param.type}
                    </code>
                  </TableCell>
                  <TableCell className="font-mono text-muted-foreground">{param.default || '—'}</TableCell>
                  <TableCell className="text-muted-foreground">{param.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Returns</h3>
        {api.returns.length === 0 ? (
          <p className="text-sm text-muted-foreground">This hook does not return a value.</p>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell isHeader>Name</TableCell>
                <TableCell isHeader>Type</TableCell>
                <TableCell isHeader>Description</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {api.returns.map((ret) => (
                <TableRow key={ret.name}>
                  <TableCell className="font-mono font-medium">{ret.name}</TableCell>
                  <TableCell>
                    <code className="rounded-md bg-primary/10 px-1.5 py-0.5 font-mono text-[11px] text-primary">
                      {ret.type}
                    </code>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{ret.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </section>
  );
};

export default APIReference;
