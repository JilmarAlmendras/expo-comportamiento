"use client";

import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Jalasoft",
      logo: GalleryVerticalEnd,
      plan: "Corporation",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Introduccion",
      url: "#",
      icon: AudioWaveform,
      isActive: true,
      items: [
        {
          title: "Comportamiento",
          url: "/introduccion",
        },
      ],
    },
    {
      title: "Contexto de la empresa",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Jalasoft",
          url: "/contexto",
        },
      ],
    },
    {
      title: "Objetivo general",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Desarrollar",
          url: "/desarrollar",
        },
      ],
    },
    {
      title: "Objetivos especificos",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Diagnosticar",
          url: "/diagnosticar",
        },
        {
          title: "Evaluar",
          url: "/evaluar",
        },
        {
          title: "Seleccionar",
          url: "/seleccionar",
        },
      ],
    },
    {
      title: "Filosofia institucional",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Mision",
          url: "/mision",
        },
        {
          title: "Vision",
          url: "/vision",
        },
        {
          title: "Valores",
          url: "/valores",
        },
        {
          title: "Politicas",
          url: "/politicas",
        },
      ],
    },
    {
      title: "Estructura organizacional",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Organigrama",
          url: "/organigrama",
        },
        {
          title: "Descripcion de puestos",
          url: "/descripcion",
        },
      ],
    },
    {
      title: "Problema central",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Descripcion del problema",
          url: "/problema",
        },
        {
          title: "Arbol de problemas",
          url: "/arbol",
        },
        {
          title: "Justificacion de causas",
          url: "/justificacion",
        },
      ],
    },
    {
      title: "Objetivo situacional",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Objetivo general",
          url: "/general",
        },
        {
          title: "Objetivos especificos",
          url: "/especificos",
        },
        {
          title: "Arbol de objetivos",
          url: "/objetivos",
        },
      ],
    },
    {
      title: "Analisis situacional interno",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Protocolo de identificacion",
          url: "/protocolo",
        },
        {
          title: "Caracteristicas biograficas",
          url: "/biograficas",
        },
        {
          title: "Analisis FODA",
          url: "/foda",
        },
        {
          title: "Evaluacion 360 grados",
          url: "/evaluacion",
        },
        {
          title: "Herramientas de diagnostico",
          url: "/herramientas",
        },
      ],
    },
    {
      title: "Propuesta de solucion",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Reestructuracion",
          url: "/reestructuracion",
        },
        {
          title: "Administracion del cambio",
          url: "/administracion",
        },
        {
          title: "Acciones de motivacion",
          url: "/acciones",
        },
      ],
    },
    {
      title: "Herramientas de gestion",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Empoderamiento",
          url: "/empoderamiento",
        },
        {
          title: "Outsourcing",
          url: "/outsourcing",
        },
        {
          title: "Joint venture",
          url: "/joint",
        },
      ],
    },
    {
      title: "Concluciones",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "El plan estrategico",
          url: "/concluciones",
        },
      ],
    },
  ],
  // projects: [
  //   {
  //     name: "Design Engineering",
  //     url: "#",
  //     icon: Frame,
  //   },
  //   {
  //     name: "Sales & Marketing",
  //     url: "#",
  //     icon: PieChart,
  //   },
  //   {
  //     name: "Travel",
  //     url: "#",
  //     icon: Map,
  //   },
  // ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavProjects projects={data.projects} /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
