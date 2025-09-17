import React from "react";
import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function BuyersPage({ searchParams }: { searchParams?: any }) {
  const page = Number(searchParams?.page || 1);
  const pageSize = 10;
  const skip = (Math.max(page,1)-1)*pageSize;

  const where: any = {};
  if (searchParams?.city) where.city = searchParams.city;
  if (searchParams?.propertyType) where.propertyType = searchParams.propertyType;
  if (searchParams?.status) where.status = searchParams.status;
  if (searchParams?.timeline) where.timeline = searchParams.timeline;
  if (searchParams?.search) {
    where.OR = [
      { fullName: { contains: searchParams.search, mode: "insensitive" } },
      { email: { contains: searchParams.search, mode: "insensitive" } },
      { phone: { contains: searchParams.search } },
    ];
  }

  const [total, items] = await Promise.all([
    prisma.buyer.count({ where }),
    prisma.buyer.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      skip,
      take: pageSize,
      select: { id:true, fullName:true, phone:true, city:true, propertyType:true, budgetMin:true, budgetMax:true, timeline:true, status:true, updatedAt:true }
    })
  ]);

  return (
    <main style={{ padding: 20 }}>
      <h2>Buyers</h2>
      <Link href="/buyers/new">Create new</Link>
      <table style={{ width: "100%", marginTop: 12, borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th><th>Phone</th><th>City</th><th>Property</th><th>Budget</th><th>Timeline</th><th>Status</th><th>UpdatedAt</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((b: any) => (
            <tr key={b.id}>
              <td>{b.fullName}</td>
              <td>{b.phone}</td>
              <td>{b.city}</td>
              <td>{b.propertyType}</td>
              <td>{b.budgetMin ?? '-'} — {b.budgetMax ?? '-'}</td>
              <td>{b.timeline}</td>
              <td>{b.status}</td>
              <td>{new Date(b.updatedAt).toLocaleString()}</td>
              <td><Link href={`/buyers/${b.id}`}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: 12 }}>
        Page: {page} / {Math.ceil(total/pageSize)}
      </div>
    </main>
  );
}
