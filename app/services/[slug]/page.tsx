import { confirmedOfferings, ConfirmedOffering } from '../confirmed-offerings';
import { serviceEditorial } from '../editorial';
import {notFound} from 'next/navigation';
import {ServiceDetail} from '../../inner-pages';
import data from '../../refresh-data.json';
import {fleetServices} from '../../fleet-data';
import {Header,Footer} from '../../components';
export function generateStaticParams(){return [...fleetServices.map(x=>({slug:x.slug})), ...Object.keys(confirmedOfferings).map(slug=>({slug}))]}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const offering = confirmedOfferings[slug];
  if (offering) return { title: offering.title, description: offering.deliverable, alternates: { canonical: `/services/${slug}` }, openGraph: { images: [{ url: offering.photo, alt: offering.alt }] } };
  const v=data.services.find(x=>x.slug===slug);if(!v)return {};return {title:v.title,description:v.description,alternates:{canonical:'https://callcenteroutsourced.com/services/'+slug},openGraph:{title:v.title,description:v.description,images:[{url:serviceEditorial[slug]?.photo.src??v.image,alt:serviceEditorial[slug]?.photo.alt??v.alt}]}}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const offering = confirmedOfferings[slug];
  if (offering) return <><Header/><main id="main-content"><ConfirmedOffering offering={offering} slug={slug} /></main><Footer/></>;
  const v=fleetServices.find(x=>x.slug===slug);if(!v)notFound();const content={slug,audience:v.audience,problem:v.problem,inputs:v.sourceRecords,work:v.tasks,outputs:v.outputs,controls:v.controls,boundaries:[...v.boundaries,...v.managerApprovals],scenarios:[...v.startingScenarios,v.example],workflow:v.workflow,faqs:v.faqs,extra:[{title:'Your first week',items:v.firstWeek}]};
const display=data.services.find(x=>x.slug===slug)!;const schema={'@context':'https://schema.org','@type':'Service',name:display.title,description:display.description,url:'https://callcenteroutsourced.com/services/'+slug,provider:{'@type':'Organization',name:data.brand}};
return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><Header/><main id="main-content"><ServiceDetail content={content}/>{slug==="operations-support"&&<ScopeExample id={slug}/>}</main><Footer/></>}
import ScopeExample from "../ScopeExample";
