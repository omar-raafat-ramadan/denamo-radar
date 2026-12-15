'use client';

import type { JSX } from 'react';
import { useState } from 'react';

import { Loader2Icon } from 'lucide-react';
import { toast } from 'sonner';

import Alert from '@/components/ui/Alert';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Checkbox from '@/components/ui/Checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/Dialog';
import Empty from '@/components/ui/Empty';
import Label from '@/components/ui/Label';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/Sheet';
import Skeleton from '@/components/ui/Skeleton';
import Spinner from '@/components/ui/Spinner';
import Text from '@/components/ui/Text';
import TextArea from '@/components/ui/TextArea';
import TextInput from '@/components/ui/TextInput';
import { appConfig } from '@/config/appConfig';

function Section({ title, children }: { title: string; children: React.ReactNode }): JSX.Element {
    return (
        <section className="flex min-w-0 flex-col gap-4 border-b border-border py-8 last:border-b-0">
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            <div className="min-w-0">{children}</div>
        </section>
    );
}

export default function UiShowcaseClient(): JSX.Element {
    const [checked, setChecked] = useState(false);

    return (
        <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2">
                <p className="text-sm font-medium text-primary">Development only</p>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{appConfig.appInfo.name} UI Showcase</h1>
                <Text color="muted-foreground" className="max-w-2xl text-pretty">
                    Preview shared components and states without backend APIs. Resize the viewport to validate responsive
                    behavior (320 / 375 / 768 / 1024 / 1440 / 1920).
                </Text>
            </div>

            <Section title="Buttons">
                <div className="flex flex-wrap gap-3">
                    <Button>Primary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button disabled>Disabled</Button>
                    <Button>
                        <Loader2Icon className="size-4 animate-spin" /> Loading
                    </Button>
                    <Button onClick={() => toast.success('Toast works')}>Toast</Button>
                </div>
            </Section>

            <Section title="Inputs">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="flex min-w-0 flex-col gap-2">
                        <Label htmlFor="demo-name">Name</Label>
                        <TextInput id="demo-name" name="demo-name" placeholder="Jane Doe" />
                    </div>
                    <div className="flex min-w-0 flex-col gap-2">
                        <Label htmlFor="demo-disabled">Disabled</Label>
                        <TextInput id="demo-disabled" name="demo-disabled" placeholder="Unavailable" disabled />
                    </div>
                    <div className="md:col-span-2">
                        <TextArea
                            label="Notes"
                            name="demo-notes"
                            placeholder="Long text should wrap without overflowing the page."
                        />
                    </div>
                    <Checkbox label="Accept terms" checked={checked} onCheckedChange={(v) => setChecked(Boolean(v))} />
                </div>
            </Section>

            <Section title="Badges & alerts">
                <div className="flex flex-wrap gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Error</Badge>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3">
                    <Alert title="Information" description="Use alerts for non-blocking feedback." />
                    <Alert
                        variant="destructive"
                        title="Something failed"
                        description="Validation or API errors can be long and must wrap cleanly on small screens."
                    />
                </div>
            </Section>

            <Section title="Cards">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Card title="Request" description="Department workflow card" content={<Text>Content adapts to available width.</Text>} />
                    <Card title="Approval" description="Pending review" content={<Text color="muted-foreground">Empty-ish state</Text>} />
                </div>
            </Section>

            <Section title="Dialog & sheet">
                <div className="flex flex-wrap gap-3">
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline">Open dialog</Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-lg">
                            <DialogHeader>
                                <DialogTitle>Confirm action</DialogTitle>
                                <DialogDescription>
                                    Confirmation dialogs should remain usable on 320px viewports without horizontal scroll.
                                </DialogDescription>
                            </DialogHeader>
                            <DialogFooter className="flex-col gap-2 sm:flex-row">
                                <Button variant="outline">Cancel</Button>
                                <Button>Confirm</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>

                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline">Open sheet</Button>
                        </SheetTrigger>
                        <SheetContent className="w-full sm:max-w-md">
                            <SheetHeader>
                                <SheetTitle>Filters</SheetTitle>
                                <SheetDescription>
                                    Mobile/tablet drawer pattern for filters and secondary navigation.
                                </SheetDescription>
                            </SheetHeader>
                            <div className="mt-4 flex flex-col gap-3">
                                <Label htmlFor="sheet-search">Search</Label>
                                <TextInput id="sheet-search" name="sheet-search" placeholder="Search…" />
                                <Button className="w-full">Apply</Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </Section>

            <Section title="Loading / empty / error">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="flex flex-col gap-3 rounded-lg border p-4">
                        <Spinner />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                    <Empty
                        title="No requests yet"
                        description="Create a request to get started."
                        actionText="Create request"
                        action={() => toast.message('Action placeholder')}
                    />
                    <Alert variant="destructive" title="Failed to load" description="Retry or check your connection." />
                </div>
            </Section>

            <Section title="Responsive table container">
                <div className="w-full overflow-x-auto rounded-lg border">
                    <table className="w-full min-w-[640px] text-left text-sm">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="px-3 py-2 font-medium">ID</th>
                                <th className="px-3 py-2 font-medium">Request</th>
                                <th className="px-3 py-2 font-medium">Department</th>
                                <th className="px-3 py-2 font-medium">Status</th>
                                <th className="px-3 py-2 font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1, 2, 3].map((id) => (
                                <tr key={id} className="border-t">
                                    <td className="px-3 py-2">{id}</td>
                                    <td className="px-3 py-2">Sample request with a longer title</td>
                                    <td className="px-3 py-2">Operations</td>
                                    <td className="px-3 py-2">
                                        <Badge variant="secondary">Pending</Badge>
                                    </td>
                                    <td className="px-3 py-2">
                                        <Button size="sm" variant="outline">
                                            View
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Text color="muted-foreground" className="mt-2 text-xs">
                    Horizontal scroll stays inside the table container — the page itself should not overflow.
                </Text>
            </Section>
        </main>
    );
}
