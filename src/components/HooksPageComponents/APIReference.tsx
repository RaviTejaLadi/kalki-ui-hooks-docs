import {
  Badge,
  Box,
  Card,
  CardContent,
  Code,
  Heading,
  Paragraph,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from 'kalki-ui';
import { Braces } from 'lucide-react';
import type { HookAPI } from '@/types/HookAPI';
import SectionTitle from './SectionTitle';

interface APIReferenceProps {
  api?: HookAPI;
}

const APIReference = ({ api }: APIReferenceProps) => {
  if (!api) return null;

  return (
    <Card className="border-border/70 shadow-sm">
      <CardContent className="space-y-6 p-5 sm:p-6">
        <SectionTitle icon={Braces}>API Reference</SectionTitle>

        <Box>
          <Heading as="h3" className="mb-3 text-sm font-semibold tracking-normal text-foreground sm:text-sm md:text-sm">
            Parameters
          </Heading>
          {api.parameters.length === 0 ? (
            <Paragraph size="sm">This hook takes no parameters.</Paragraph>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell isHeader>Name</TableCell>
                  <TableCell isHeader>Required</TableCell>
                  <TableCell isHeader>Type</TableCell>
                  <TableCell isHeader>Default</TableCell>
                  <TableCell isHeader className="min-w-[12rem]">
                    Description
                  </TableCell>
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
                      <Code variant="primary" size="sm" className="whitespace-normal break-words sm:whitespace-normal">
                        {param.type}
                      </Code>
                    </TableCell>
                    <TableCell className="font-mono text-muted-foreground">{param.default || '—'}</TableCell>
                    <TableCell className="min-w-[12rem] text-muted-foreground">{param.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Box>

        <Box>
          <Heading as="h3" className="mb-3 text-sm font-semibold tracking-normal text-foreground sm:text-sm md:text-sm">
            Returns
          </Heading>
          {api.returns.length === 0 ? (
            <Paragraph size="sm">This hook does not return a value.</Paragraph>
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
                      <Code variant="primary" size="sm" className="whitespace-normal break-words sm:whitespace-normal">
                        {ret.type}
                      </Code>
                    </TableCell>
                    <TableCell className="min-w-[12rem] text-muted-foreground">{ret.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default APIReference;
